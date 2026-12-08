use super::WishlezError;
use super::account::create_account;
use super::account_models::{BuiltinAccountId, CreateOrUpdateAccountRequest};
use super::account_type_models::AccountType;
use super::sql::*;

pub const SCHEMA_VERSION: i32 = 1;

pub fn create_portfolio(tx: &rusqlite::Transaction) -> Result<(), WishlezError> {
    tx.pragma_update(None, "user_version", SCHEMA_VERSION)?;
    tx.execute(CREATE_ACCOUNTS, [])?;
    tx.execute(CREATE_JOURNALS, [])?;
    tx.execute(CREATE_TAGS, [])?;
    tx.execute(CREATE_TAGS_FEEDBACK, [])?;
    tx.execute(CREATE_TRANSACTIONS, [])?;
    tx.execute(CREATE_TRANSACTIONS_TAGS, [])?;

    create_account(
        tx,
        CreateOrUpdateAccountRequest {
            id: Some(BuiltinAccountId::CashExpenses.as_str()),
            name: "Cash Expenses".to_string(),
            account_type: AccountType::Expense,
            is_built_in: true,
            opening_balance: 0,
        },
    )?;
    create_account(
        tx,
        CreateOrUpdateAccountRequest {
            id: Some(BuiltinAccountId::CashIncomes.as_str()),
            name: "Cash Incomes".to_string(),
            account_type: AccountType::Income,
            is_built_in: true,
            opening_balance: 0,
        },
    )?;
    create_account(
        tx,
        CreateOrUpdateAccountRequest {
            id: Some(BuiltinAccountId::OpeningBalances.as_str()),
            name: "Opening Balances".to_string(),
            account_type: AccountType::Equity,
            is_built_in: true,
            opening_balance: 0,
        },
    )?;

    Ok(())
}
