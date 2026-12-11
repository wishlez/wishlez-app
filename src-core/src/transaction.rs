use super::WishlezError;
use super::account_traits::MapAccount;
use super::journal::{delete_journal, read_journal};
use super::sql::*;
use super::tag_traits::MapTags;
use super::transaction_models;
use super::transaction_tag::{create_transaction_tag, delete_transaction_tag};
use super::transaction_tag_models::TransactionTag;
use rusqlite::named_params;
pub use transaction_models::{CreateOrUpdateTransactionRequest, Transaction};

pub fn create_transactions(
    tx: &rusqlite::Transaction,
    request: Vec<CreateOrUpdateTransactionRequest>,
) -> Result<(), WishlezError> {
    let resolve: Result<Vec<_>, WishlezError> = request
        .into_iter()
        .map(|mut transaction| {
            transaction.id = Some(uuid::Uuid::now_v7().to_string());
            update_transaction(tx, transaction)
        })
        .collect();
    resolve?;

    Ok(())
}

pub fn read_transactions_without_journal(
    tx: &rusqlite::Transaction,
) -> Result<Vec<Transaction>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_TRANSACTIONS_WITHOUT_JOURNAL)?;
    let transactions = stmt
        .query_map([], |row| Transaction::try_from(row))?
        .collect::<Result<Vec<Transaction>, _>>()?
        .map_tags(tx)?
        .map_account(tx)?;

    Ok(transactions)
}

pub fn read_matching_transactions(
    tx: &rusqlite::Transaction,
    date: String,
    amount: i64,
) -> Result<Vec<Transaction>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_MATCHING_TRANSACTIONS)?;
    let transactions = stmt
        .query_map(
            named_params! { ":date": &date, ":amount": &amount },
            |row| Transaction::try_from(row),
        )?
        .collect::<Result<Vec<Transaction>, _>>()?
        .map_tags(tx)?
        .map_account(tx)?;

    Ok(transactions)
}

pub fn read_transaction(
    tx: &rusqlite::Transaction,
    id: String,
) -> Result<Transaction, WishlezError> {
    let mut stmt = tx.prepare(SELECT_TRANSACTION)?;
    let transaction = stmt
        .query_row(named_params! { ":id": &id }, |row| {
            Transaction::try_from(row)
        })?
        .map_tags(tx)?
        .map_account(tx)?;

    Ok(transaction)
}

pub fn update_transaction(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateTransactionRequest,
) -> Result<(), WishlezError> {
    tx.execute(
        UPSERT_TRANSACTION,
        named_params! {
            ":id": &request.id,
            ":description": &request.description,
            ":amount": &request.amount,
            ":date": &request.date,
            ":account_id": &request.account_id,
            ":journal_id": &request.journal_id
        },
    )?;

    let mut stmt = tx.prepare(SELECT_TRANSACTION_TAGS)?;
    let existing_tags = stmt
        .query_map(named_params! { ":transaction_id": &request.id }, |row| {
            row.get("tag")
        })?
        .collect::<Result<Vec<String>, _>>()?;

    let tags_to_add: Vec<String> = request
        .approved_tags
        .iter()
        .filter(|tag| !existing_tags.contains(tag))
        .cloned()
        .collect();
    let tags_to_remove: Vec<String> = existing_tags
        .iter()
        .filter(|tag| !request.approved_tags.contains(tag))
        .cloned()
        .collect();

    for tag in tags_to_add {
        create_transaction_tag(
            tx,
            TransactionTag {
                transaction_id: request.id.clone().unwrap(),
                tag: tag.clone(),
            },
        )?;
    }

    for tag in tags_to_remove {
        delete_transaction_tag(
            tx,
            TransactionTag {
                transaction_id: request.id.clone().unwrap(),
                tag: tag.clone(),
            },
        )?;
    }

    Ok(())
}

pub fn delete_transaction(tx: &rusqlite::Transaction, id: String) -> Result<(), WishlezError> {
    let journal_id = read_transaction(tx, id.clone())?.journal_id;

    tx.execute(DELETE_TRANSACTION, named_params!(":id": &id))?;

    if let Some(journal_id) = journal_id {
        let has_user_entries = read_journal(tx, journal_id.clone())?
            .transactions
            .unwrap_or_default()
            .iter()
            .any(|transaction| {
                transaction
                    .account
                    .as_ref()
                    .is_some_and(|account| !account.is_built_in)
            });

        if !has_user_entries {
            delete_journal(tx, journal_id, false)?;
        }
    }

    Ok(())
}
