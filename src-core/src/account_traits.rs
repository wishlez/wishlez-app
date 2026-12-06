use super::WishlezError;
use super::account::read_account;
use super::account_models::Account;

pub trait WithAccount {
    fn account_id(&self) -> &str;
    fn set_account(&mut self, account: Account);
}

pub trait MapAccount {
    type Output;
    fn map_account(self, tx: &rusqlite::Transaction) -> Result<Self::Output, WishlezError>;
}

impl<Item: WithAccount> MapAccount for Item {
    type Output = Item;
    fn map_account(mut self, tx: &rusqlite::Transaction) -> Result<Item, WishlezError> {
        let account = read_account(tx, self.account_id().to_string())?;
        self.set_account(account);
        Ok(self)
    }
}

impl<Item: WithAccount> MapAccount for Vec<Item> {
    type Output = Vec<Item>;
    fn map_account(self, tx: &rusqlite::Transaction) -> Result<Vec<Item>, WishlezError> {
        self.into_iter().map(|item| item.map_account(tx)).collect()
    }
}
