use super::WishlezError;
use super::account_models::BuiltinAccountId;
use super::journal::read_journal;

pub trait WithOpeningBalance {
    fn account_id(&self) -> &str;
    fn set_opening_balance(&mut self, opening_balance: i64);
}

pub trait MapOpeningBalance {
    type Output;
    fn map_opening_balance(self, tx: &rusqlite::Transaction) -> Result<Self::Output, WishlezError>;
}

impl<Item: WithOpeningBalance> MapOpeningBalance for Item {
    type Output = Item;
    fn map_opening_balance(mut self, tx: &rusqlite::Transaction) -> Result<Item, WishlezError> {
        let journal = match read_journal(tx, self.account_id().to_string()) {
            Ok(journal) => Some(journal),
            Err(rusqlite::Error::QueryReturnedNoRows) => None,
            Err(error) => return Err(error),
        };

        if let Some(journal) = journal {
            let opening_balance = journal
                .transactions
                .as_ref()
                .and_then(|transactions| {
                    transactions.iter().find(|transaction| {
                        transaction.account_id == BuiltinAccountId::OpeningBalances.as_str()
                    })
                })
                .map(|transaction| -transaction.amount)
                .unwrap_or(0);
            self.set_opening_balance(opening_balance);
        } else {
            self.set_opening_balance(0);
        }

        Ok(self)
    }
}
