#[derive(serde::Serialize, serde::Deserialize, ts_rs::TS, Eq, PartialEq, Hash, Clone, Copy)]
#[serde(rename_all = "snake_case")]
#[ts(export)]
pub enum MenuId {
    FileCreate,
    FileOpen,
    FileImportTransactions,
    //
    AccountList,
    AccountCreate,
    AccountEdit,
    AccountDelete,
    //
    TagList,
    TagCreate,
    TagEdit,
    TagDelete,
    //
    TransactionList,
    TransactionCreate,
    TransactionEdit,
    TransactionDelete,
    TransactionQuickReconcile,
    TransactionReconcile,
    //
    OpenFileLauncher,
    OpenAbout,
}

impl MenuId {
    pub fn as_str(&self) -> String {
        let value = serde_json::to_value(self).expect("MenuId serialization failed");

        serde_json::from_value(value).expect("MenuId must serialize as a string")
    }
}
