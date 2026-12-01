use super::WishlezError;
use super::account_models::Account;
use super::transaction_tag::read_transaction_tags;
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

pub trait MapTags {
    type Output;
    fn map_tags(self, tx: &rusqlite::Transaction) -> Result<Self::Output, WishlezError>;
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

impl MapTags for Transaction {
    type Output = Transaction;
    fn map_tags(self, tx: &rusqlite::Transaction) -> Result<Transaction, WishlezError> {
        let mut transaction = self;
        transaction.tags = read_transaction_tags(tx, transaction.id.clone())?;
        Ok(transaction)
    }
}

impl MapTags for Vec<Transaction> {
    type Output = Vec<Transaction>;
    fn map_tags(self, tx: &rusqlite::Transaction) -> Result<Vec<Transaction>, WishlezError> {
        self.into_iter()
            .map(|mut transaction| {
                transaction.tags = read_transaction_tags(tx, transaction.id.clone())?;
                Ok(transaction)
            })
            .collect()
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

impl MapTags for Vec<TransactionExtended> {
    type Output = Vec<TransactionExtended>;
    fn map_tags(
        self,
        tx: &rusqlite::Transaction,
    ) -> Result<Vec<TransactionExtended>, WishlezError> {
        self.into_iter()
            .map(|mut transaction_extended| {
                transaction_extended.transaction.tags =
                    read_transaction_tags(tx, transaction_extended.transaction.id.clone())?;
                Ok(transaction_extended)
            })
            .collect::<Result<Vec<TransactionExtended>, WishlezError>>()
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
