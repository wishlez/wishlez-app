use super::WithNewId;
use super::account_type_models::*;
use super::opening_balance_traits::WithOpeningBalance;
use super::sql::*;
use super::transaction_models::Transaction;
use super::transaction_traits::WithTransactions;
use rusqlite::Row;

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct Account {
    pub id: String,
    pub name: String,
    pub account_type: AccountType,
    pub is_built_in: bool,
    pub transactions: Option<Vec<Transaction>>,
    pub opening_balance: Option<i64>,
}

impl TryFrom<&Row<'_>> for Account {
    type Error = rusqlite::Error;

    fn try_from(row: &Row) -> Result<Self, Self::Error> {
        Ok(Account {
            id: row.get("id")?,
            name: row.get("name")?,
            account_type: row.get("account_type")?,
            is_built_in: row.get("is_built_in")?,
            transactions: None,
            opening_balance: None,
        })
    }
}

impl WithTransactions for Account {
    const SELECT_TRANSACTIONS: &'static str = SELECT_TRANSACTIONS_OF_ACCOUNT;

    fn owner_id(&self) -> Option<&str> {
        Some(&self.id)
    }

    fn set_transactions(&mut self, transactions: Vec<Transaction>) {
        self.transactions = Some(transactions);
    }
}

impl WithOpeningBalance for Account {
    fn account_id(&self) -> &str {
        &self.id
    }

    fn set_opening_balance(&mut self, opening_balance: i64) {
        self.opening_balance = Some(opening_balance);
    }
}

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "kebab-case")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub enum BuiltinAccountId {
    CashExpenses,
    CashIncomes,
    OpeningBalances,
}

impl BuiltinAccountId {
    pub fn as_str(&self) -> String {
        match self {
            BuiltinAccountId::CashExpenses => "builtin-cash-expenses".to_string(),
            BuiltinAccountId::CashIncomes => "builtin-cash-incomes".to_string(),
            BuiltinAccountId::OpeningBalances => "builtin-opening-balances".to_string(),
        }
    }
}

#[derive(Clone)]
#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize, serde::Deserialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct CreateOrUpdateAccountRequest {
    pub id: Option<String>,
    pub name: String,
    pub account_type: AccountType,
    pub is_built_in: bool,
    pub opening_balance: i64,
}

impl WithNewId for CreateOrUpdateAccountRequest {
    fn id_mut(&mut self) -> &mut Option<String> {
        &mut self.id
    }
}
