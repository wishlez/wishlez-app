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
pub struct Tag {
    pub name: String,
    pub transactions: Option<Vec<Transaction>>,
}

impl TryFrom<&Row<'_>> for Tag {
    type Error = rusqlite::Error;

    fn try_from(row: &Row) -> Result<Self, Self::Error> {
        Ok(Tag {
            name: row.get("name")?,
            transactions: None,
        })
    }
}

impl WithTransactions for Tag {
    const SELECT_TRANSACTIONS: &'static str = SELECT_TRANSACTIONS_OF_TAGS;

    fn owner_id(&self) -> Option<&str> {
        Some(&self.name)
    }

    fn set_transactions(&mut self, transactions: Vec<Transaction>) {
        self.transactions = Some(transactions);
    }
}

#[derive(Clone)]
#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize, serde::Deserialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct CreateOrUpdateTagRequest {
    pub name: String,
}
