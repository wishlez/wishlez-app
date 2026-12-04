use super::WishlezError;
use super::transaction_tag::read_transaction_tags;

pub trait WithTags {
    fn tagged_id(&self) -> &str;
    fn set_tags(&mut self, tags: Vec<String>);
}

pub trait MapTags {
    type Output;
    fn map_tags(self, tx: &rusqlite::Transaction) -> Result<Self::Output, WishlezError>;
}

impl<Item: WithTags> MapTags for Item {
    type Output = Item;
    fn map_tags(mut self, tx: &rusqlite::Transaction) -> Result<Item, WishlezError> {
        let tags = read_transaction_tags(tx, self.tagged_id().to_string())?;
        self.set_tags(tags);
        Ok(self)
    }
}

impl<Item: WithTags> MapTags for Vec<Item> {
    type Output = Vec<Item>;
    fn map_tags(self, tx: &rusqlite::Transaction) -> Result<Vec<Item>, WishlezError> {
        self.into_iter().map(|item| item.map_tags(tx)).collect()
    }
}
