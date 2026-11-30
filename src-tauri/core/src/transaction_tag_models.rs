use rusqlite::Row;

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct TransactionTag {
    pub transaction_id: String,
    pub tag: String,
}

impl TryFrom<Row<'_>> for TransactionTag {
    type Error = rusqlite::Error;

    fn try_from(row: Row<'_>) -> Result<Self, Self::Error> {
        Ok(TransactionTag {
            transaction_id: row.get("transaction_id")?,
            tag: row.get("tag")?,
        })
    }
}
