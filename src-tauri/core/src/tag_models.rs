use super::WishlezError;
use super::transaction_tag::read_transaction_tags;
use rusqlite::Row;

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct Tag {
    pub name: String,
    pub transaction_count: i64,
}

impl TryFrom<&Row<'_>> for Tag {
    type Error = rusqlite::Error;

    fn try_from(row: &Row) -> Result<Self, Self::Error> {
        Ok(Tag {
            name: row.get("name")?,
            transaction_count: row.get("transaction_count")?,
        })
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
