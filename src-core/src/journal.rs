use super::WishlezError;
use super::WithNewId;
use super::account_traits::MapAccount;
use super::journal_models;
use super::journal_traits::{IntoJournals, MapJournal};
use super::sql::*;
use super::transaction_models::Transaction;
use super::transaction_traits::{MapTransactions, TransactionInclude};
pub use journal_models::{CreateOrUpdateJournalRequest, Journal};
use rusqlite::named_params;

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
        .map(|mut transaction| {
            transaction.journal_id = Option::from(id.clone());
            transaction.id = Some(
                transaction
                    .id
                    .clone()
                    .unwrap_or_else(|| uuid::Uuid::now_v7().to_string()),
            );
            super::transaction::update_transaction(tx, transaction)
        })
        .collect();
    resolve?;

    Ok(())
}

pub fn read_journals(tx: &rusqlite::Transaction) -> Result<Vec<Journal>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_TRANSACTIONS)?;
    let result = stmt
        .query_map([], |row| Transaction::try_from(row))?
        .collect::<Result<Vec<Transaction>, _>>()?
        .map_account(tx)?
        .map_journal(tx)?
        .into_journals();

    Ok(result)
}

pub(super) fn read_journal_row(
    tx: &rusqlite::Transaction,
    id: String,
) -> Result<Journal, WishlezError> {
    let journal = tx.query_row(SELECT_JOURNAL, named_params! { ":id": &id }, |row| {
        Journal::try_from(row)
    })?;

    Ok(journal)
}

pub fn read_journal(tx: &rusqlite::Transaction, id: String) -> Result<Journal, WishlezError> {
    let journal = read_journal_row(tx, id)?
        .map_transactions_including(tx, &TransactionInclude::new().account())?;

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

pub fn delete_journal(
    tx: &rusqlite::Transaction,
    id: String,
    cascade: bool,
) -> Result<(), WishlezError> {
    if cascade {
        tx.execute(DELETE_TRANSACTIONS_OF_JOURNAL, named_params! { ":id": &id })?;
    }
    tx.execute(
        DELETE_TRANSACTIONS_BUILT_IN_JOURNAL,
        named_params! { ":id": &id },
    )?;
    tx.execute(DELETE_JOURNAL, named_params!(":id": &id))?;
    Ok(())
}
