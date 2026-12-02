use super::WishlezError;
use super::journal_models;
use super::journal_models::MapTransactions;
use super::sql::*;
use super::tag_models::MapTags;
use super::traits::WithNewId;
use super::transaction_models::TransactionExtended;
use rusqlite::named_params;

pub use journal_models::{CreateOrUpdateJournalRequest, Journal};

pub fn create_journal(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateJournalRequest,
) -> Result<(), WishlezError> {
    let (request, id) = request.with_new_id();

    tx.execute(
        INSERT_JOURNAL,
        named_params! {
            ":id": &request.id,
            ":description": &request.description,
        },
    )?;

    let resolve: Result<Vec<_>, WishlezError> = request
        .transactions
        .into_iter()
        .map(|mut t| {
            t.journal_id = Option::from(id.clone());
            t.id = Some(
                t.id.clone()
                    .unwrap_or_else(|| uuid::Uuid::now_v7().to_string()),
            );
            super::transaction::update_transaction(tx, t)
        })
        .collect();
    resolve?;

    Ok(())
}

pub fn read_journals(tx: &rusqlite::Transaction) -> Result<Vec<Journal>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_JOURNALS)?;
    let result = stmt
        .query_map([], |row| TransactionExtended::try_from(row))?
        .collect::<Result<Vec<TransactionExtended>, _>>()?
        .map_tags(tx)?
        .map_transactions();

    Ok(result)
}

pub fn read_journal(tx: &rusqlite::Transaction, id: String) -> Result<Journal, WishlezError> {
    let mut stmt = tx.prepare(SELECT_JOURNAL)?;
    let journal = stmt
        .query_map(named_params! { ":id": &id }, |row| {
            TransactionExtended::try_from(row)
        })?
        .collect::<Result<Vec<TransactionExtended>, _>>()?
        .map_tags(tx)?
        .map_transactions()
        .into_iter()
        .next()
        .ok_or(rusqlite::Error::QueryReturnedNoRows)?;

    Ok(journal)
}

pub fn update_journal(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateJournalRequest,
) -> Result<(), WishlezError> {
    tx.execute(
        UPDATE_JOURNAL,
        named_params! {
            ":id": &request.id,
            ":description": &request.description
        },
    )?;

    let resolve: Result<Vec<_>, WishlezError> = request
        .transactions
        .into_iter()
        .map(|transaction| super::transaction::update_transaction(tx, transaction))
        .collect();
    resolve?;

    Ok(())
}

pub fn delete_journal(tx: &rusqlite::Transaction, id: String) -> Result<(), WishlezError> {
    tx.execute(DELETE_JOURNAL, named_params!(":id": &id))?;
    Ok(())
}
