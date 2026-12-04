use super::account_models::Account;
use super::account_traits::WithAccount;
use super::journal_models::Journal;
use super::tag_traits::WithTags;
use super::journal_traits::WithJournal;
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
    pub account_id: String,
    pub journal_id: Option<String>,
    pub tags: Option<Vec<String>>,
    pub account: Option<Account>,
    pub journal: Option<Journal>,
}

impl TryFrom<&Row<'_>> for Transaction {
    type Error = rusqlite::Error;

    fn try_from(row: &Row<'_>) -> Result<Self, Self::Error> {
        Ok(Transaction {
            id: row.get("id")?,
            description: row.get("description")?,
            amount: row.get("amount")?,
            date: row.get("date")?,
            account_id: row.get("account_id")?,
            journal_id: row.get("journal_id")?,
            tags: None,
            account: None,
            journal: None,
        })
    }
}

impl WithTags for Transaction {
    fn tagged_id(&self) -> &str {
        &self.id
    }

    fn set_tags(&mut self, tags: Vec<String>) {
        self.tags = Some(tags);
    }
}

impl WithAccount for Transaction {
    fn account_id(&self) -> &str {
        &self.account_id
    }

    fn set_account(&mut self, account: Account) {
        self.account = Some(account);
    }
}

impl WithJournal for Transaction {
    fn journal_id(&self) -> Option<&str> {
        self.journal_id.as_deref()
    }

    fn set_journal(&mut self, journal: Journal) {
        self.journal = Some(journal);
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
