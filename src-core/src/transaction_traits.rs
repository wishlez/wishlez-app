use super::WishlezError;
use super::account_traits::MapAccount;
use super::tag_traits::MapTags;
use super::transaction_models::Transaction;
use rusqlite::named_params;

#[derive(Clone, Copy)]
pub struct TransactionInclude {
    tags: bool,
    account: bool,
}

impl TransactionInclude {
    pub fn new() -> Self {
        TransactionInclude {
            tags: false,
            account: false,
        }
    }

    pub fn tags(mut self) -> Self {
        self.tags = true;
        self
    }

    pub fn account(mut self) -> Self {
        self.account = true;
        self
    }
}

pub trait WithTransactions {
    const SELECT_TRANSACTIONS: &'static str;

    fn owner_id(&self) -> Option<&str>;
    fn set_transactions(&mut self, transactions: Vec<Transaction>);
}

pub trait MapTransactions {
    type Output;
    fn map_transactions(self, tx: &rusqlite::Transaction) -> Result<Self::Output, WishlezError>
    where
        Self: Sized,
    {
        self.map_transactions_including(tx, &TransactionInclude::new())
    }

    fn map_transactions_including(
        self,
        tx: &rusqlite::Transaction,
        include: &TransactionInclude,
    ) -> Result<Self::Output, WishlezError>;
}

impl<Item: WithTransactions> MapTransactions for Item {
    type Output = Item;
    fn map_transactions_including(
        mut self,
        tx: &rusqlite::Transaction,
        include: &TransactionInclude,
    ) -> Result<Item, WishlezError> {
        if self.owner_id().is_none() {
            return Ok(self);
        }

        let mut stmt = tx.prepare(Item::SELECT_TRANSACTIONS)?;
        let mut transactions = stmt
            .query_map(named_params! { ":id": self.owner_id() }, |row| {
                Transaction::try_from(row)
            })?
            .collect::<Result<Vec<Transaction>, _>>()?;

        if include.tags {
            transactions = transactions.map_tags(tx)?;
        }
        if include.account {
            transactions = transactions.map_account(tx)?;
        }

        self.set_transactions(transactions);
        Ok(self)
    }
}

impl<Item: WithTransactions> MapTransactions for Vec<Item> {
    type Output = Vec<Item>;
    fn map_transactions_including(
        self,
        tx: &rusqlite::Transaction,
        include: &TransactionInclude,
    ) -> Result<Vec<Item>, WishlezError> {
        self.into_iter()
            .map(|item| item.map_transactions_including(tx, include))
            .collect()
    }
}
