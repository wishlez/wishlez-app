use super::WishlezError;
use super::WithNewId;
use super::account_models;
use super::opening_balance::upsert_opening_balance;
use super::opening_balance_traits::MapOpeningBalance;
use super::sql::*;
use super::transaction::delete_transaction;
use super::transaction_traits::{MapTransactions, TransactionInclude};
pub use account_models::{Account, CreateOrUpdateAccountRequest};
use rusqlite::named_params;

pub fn create_account(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateAccountRequest,
) -> Result<(), WishlezError> {
    let request = request.with_new_id().0;

    tx.execute(
        INSERT_ACCOUNT,
        named_params! {
            ":id": &request.id,
            ":name": &request.name,
            ":account_type": &request.account_type,
            ":is_built_in": &request.is_built_in,
        },
    )?;

    upsert_opening_balance(tx, &request)?;

    Ok(())
}

pub fn read_accounts(tx: &rusqlite::Transaction) -> Result<Vec<Account>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_ACCOUNTS)?;
    let accounts = stmt
        .query_map([], |row| Account::try_from(row))?
        .collect::<Result<Vec<Account>, _>>()?;

    Ok(accounts)
}

pub fn read_account(tx: &rusqlite::Transaction, id: String) -> Result<Account, WishlezError> {
    let account = tx.query_row(SELECT_ACCOUNT, named_params!(":id": &id), |row| {
        Account::try_from(row)
    })?;

    Ok(account)
}

pub fn read_account_details(
    tx: &rusqlite::Transaction,
    id: String,
) -> Result<Account, WishlezError> {
    let account = read_account(tx, id)?
        .map_transactions_including(tx, &TransactionInclude::new().tags())?
        .map_opening_balance(tx)?;

    Ok(account)
}

pub fn update_account(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateAccountRequest,
) -> Result<(), WishlezError> {
    tx.execute(
        UPDATE_ACCOUNT,
        named_params! {
            ":id": &request.id,
            ":name": &request.name,
            ":account_type": &request.account_type
        },
    )?;

    upsert_opening_balance(tx, &request)?;

    Ok(())
}

pub fn delete_account(tx: &rusqlite::Transaction, id: String) -> Result<(), WishlezError> {
    read_account(tx, id.clone())?
        .map_transactions(tx)?
        .transactions
        .unwrap_or_default()
        .into_iter()
        .try_for_each(|transaction| delete_transaction(tx, transaction.id))?;

    tx.execute(DELETE_ACCOUNT, named_params!(":id": &id))?;
    Ok(())
}
