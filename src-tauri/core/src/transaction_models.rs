use super::account_models::Account;
use super::tag_models::WithTags;
use rusqlite::Row;

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct Transaction {
    pub id: String,
    pub description: String,
    pub amount: i64,
    pub date: String,
    pub account: Account,
    pub tags: Vec<String>,
}

impl TryFrom<&Row<'_>> for Transaction {
    type Error = rusqlite::Error;

    fn try_from(row: &Row<'_>) -> Result<Self, Self::Error> {
        Ok(Transaction {
            id: row.get("id")?,
            description: row.get("description")?,
            amount: row.get("amount")?,
            date: row.get("date")?,
            account: Account {
                id: row.get("account_id")?,
                name: row.get("account_name")?,
                account_type: row.get("account_type")?,
                is_built_in: row.get("account_is_built_in")?,
            },
            tags: vec![],
        })
    }
}

impl WithTags for Transaction {
    fn tagged_id(&self) -> &str {
        &self.id
    }

    fn set_tags(&mut self, tags: Vec<String>) {
        self.tags = tags;
    }
}

pub struct TransactionExtended {
    pub journal_id: Option<String>,
    pub journal_description: Option<String>,
    pub transaction: Transaction,
}

impl TryFrom<&Row<'_>> for TransactionExtended {
    type Error = rusqlite::Error;

    fn try_from(row: &Row<'_>) -> Result<Self, Self::Error> {
        Ok(TransactionExtended {
            journal_id: row.get("journal_id")?,
            journal_description: row.get("journal_description")?,
            transaction: Transaction::try_from(row)?,
        })
    }
}

impl WithTags for TransactionExtended {
    fn tagged_id(&self) -> &str {
        &self.transaction.id
    }

    fn set_tags(&mut self, tags: Vec<String>) {
        self.transaction.tags = tags;
    }
}

#[derive(Clone)]
#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize, serde::Deserialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct CreateOrUpdateTransactionRequest {
    pub id: Option<String>,
    pub description: String,
    pub amount: i64,
    pub date: String,
    pub account_id: String,
    pub journal_id: Option<String>,
    pub approved_tags: Vec<String>,
}
