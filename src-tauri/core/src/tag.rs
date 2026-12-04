use super::WishlezError;
use super::sql::*;
use super::tag_models;
use super::transaction_traits::MapTransactions;
use rusqlite::named_params;

pub use tag_models::{CreateOrUpdateTagRequest, Tag};

pub fn create_tag(
    tx: &rusqlite::Transaction,
    request: CreateOrUpdateTagRequest,
) -> Result<(), WishlezError> {
    tx.execute(
        INSERT_TAG,
        named_params!(":name": &request.name.to_lowercase()),
    )?;
    Ok(())
}

pub fn read_tags(tx: &rusqlite::Transaction) -> Result<Vec<Tag>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_TAGS)?;
    let tags = stmt
        .query_map([], |row| Tag::try_from(row))?
        .collect::<Result<Vec<Tag>, _>>()?
        .map_transactions(tx)?;

    Ok(tags)
}

pub fn read_tag(tx: &rusqlite::Transaction, name: String) -> Result<Tag, WishlezError> {
    tx.query_row(SELECT_TAG, named_params!(":name": &name), |row| {
        Tag::try_from(row)
    })
}

pub fn update_tag(
    tx: &rusqlite::Transaction,
    name: String,
    request: CreateOrUpdateTagRequest,
) -> Result<(), WishlezError> {
    tx.execute(
        UPDATE_TAG,
        named_params! {":name": &name, ":new_name": &request.name.to_lowercase()},
    )?;
    Ok(())
}

pub fn delete_tag(tx: &rusqlite::Transaction, name: String) -> Result<(), WishlezError> {
    tx.execute(DELETE_TAG, named_params!(":name": &name))?;
    Ok(())
}
