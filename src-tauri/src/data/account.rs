use super::account_models::*;
use super::sql::*;
use crate::error::WishlezError;
use crate::state::CurrentPortfolio;
use crate::traits::WithNewId;
use rusqlite::named_params;

pub(super) fn create_account_with_tx(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateAccountRequest,
) -> Result<(), WishlezError> {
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

#[tauri::command]
pub async fn read_accounts(portfolio: CurrentPortfolio) -> Result<Vec<Account>, WishlezError> {
    portfolio.with_tx(|tx| {
        let mut stmt = tx.prepare(SELECT_ACCOUNTS)?;
        let accounts = stmt
            .query_map([], |row| Account::try_from(row))?
            .collect::<Result<Vec<Account>, _>>()?;

        Ok(accounts)
    })
}

#[tauri::command]
pub async fn read_account(portfolio: CurrentPortfolio, id: String) -> Result<Account, WishlezError> {
    portfolio.with_tx(|tx| {
        let mut stmt = tx.prepare(SELECT_ACCOUNT)?;
        let account = stmt
            .query_map(named_params!(":id": &id), |row| Account::try_from(row))?
            .next()
            .ok_or(WishlezError::GeneralError {
                code: "0009".to_string(),
                message: "Account not found".to_string(),
            })??;

        Ok(account)
    })
}

#[tauri::command]
pub fn create_account(
    portfolio: CurrentPortfolio,
    request: CreateOrUpdateAccountRequest,
) -> Result<(), WishlezError> {
    portfolio.with_tx(|tx| {
        create_account_with_tx(&tx, request.with_new_id().0)?;
        Ok(())
    })
}

#[tauri::command]
pub fn update_account(
    portfolio: CurrentPortfolio,
    request: CreateOrUpdateAccountRequest,
) -> Result<(), WishlezError> {
    portfolio.with_tx(|tx| {
        let updated = tx.execute(
            UPDATE_ACCOUNT,
            named_params! {
                ":id": &request.id,
                ":name": &request.name,
                ":account_type": &request.account_type
            },
        )?;
        if updated == 0 {
            return Err(WishlezError::GeneralError {
                code: "0008".to_string(),
                message: "Account not found".to_string(),
            });
        }
        Ok(())
    })
}

#[tauri::command]
pub fn delete_account(portfolio: CurrentPortfolio, id: String) -> Result<(), WishlezError> {
    portfolio.with_tx(|tx| {
        let deleted = tx.execute(DELETE_ACCOUNT, named_params!(":id": &id))?;
        if deleted == 0 {
            return Err(WishlezError::GeneralError {
                code: "0007".to_string(),
                message: "Account not found or is built-in".to_string(),
            });
        }
        Ok(())
    })
}
