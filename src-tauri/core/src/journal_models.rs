use super::WithNewId;
use super::sql::*;
use super::transaction_models::{CreateOrUpdateTransactionRequest, Transaction};
use super::transaction_traits::WithTransactions;
use rusqlite::Row;

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct Journal {
    pub id: Option<String>,
    pub description: Option<String>,
    pub transactions: Option<Vec<Transaction>>,
}

impl TryFrom<&Row<'_>> for Journal {
    type Error = rusqlite::Error;

    fn try_from(row: &Row<'_>) -> Result<Self, Self::Error> {
        Ok(Journal {
            id: row.get("id")?,
            description: row.get("description")?,
            transactions: None,
        })
    }
}

impl WithTransactions for Journal {
    const SELECT_TRANSACTIONS: &'static str = SELECT_TRANSACTIONS_OF_JOURNAL;

    fn owner_id(&self) -> Option<&str> {
        self.id.as_deref()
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
pub struct CreateOrUpdateJournalRequest {
    pub id: Option<String>,
    pub description: String,
    pub transactions: Vec<CreateOrUpdateTransactionRequest>,
}

impl WithNewId for CreateOrUpdateJournalRequest {
    fn id_mut(&mut self) -> &mut Option<String> {
        &mut self.id
    }
}
