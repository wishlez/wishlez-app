use super::WishlezError;
use super::sql::*;
use super::transaction_tag_models::*;
use rusqlite::{Transaction, named_params};

pub fn create_transaction_tag(
    tx: &Transaction,
    request: TransactionTag,
) -> Result<(), WishlezError> {
    tx.execute(
        INSERT_TRANSACTION_TAG,
        named_params! {
            ":transaction_id": &request.transaction_id,
            ":tag": &request.tag,
        },
    )?;

    Ok(())
}

pub fn delete_transaction_tag(
    tx: &Transaction,
    request: TransactionTag,
) -> Result<(), WishlezError> {
    tx.execute(
        DELETE_TRANSACTION_TAG,
        named_params! {
            ":transaction_id": &request.transaction_id,
            ":tag": &request.tag,
        },
    )?;

    Ok(())
}

pub fn read_transaction_tags(
    tx: &Transaction,
    transaction_id: String,
) -> Result<Vec<String>, WishlezError> {
    let mut stmt = tx.prepare(SELECT_TRANSACTION_TAGS)?;
    let tags = stmt
        .query_map(
            named_params! { ":transaction_id": &transaction_id },
            |row| row.get("tag"),
        )?
        .collect::<Result<Vec<String>, _>>()?;

    Ok(tags)
}
