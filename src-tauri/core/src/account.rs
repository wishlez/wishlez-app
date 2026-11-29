use super::WishlezError;
use super::account_models;
use super::sql::*;
use super::traits::WithNewId;
use rusqlite::named_params;

pub use account_models::{Account, CreateOrUpdateAccountRequest};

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
    tx.query_row(SELECT_ACCOUNT, named_params!(":id": &id), |row| {
        Account::try_from(row)
    })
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

    Ok(())
}

pub fn delete_account(tx: &rusqlite::Transaction, id: String) -> Result<(), WishlezError> {
    tx.execute(DELETE_ACCOUNT, named_params!(":id": &id))?;
    Ok(())
}
