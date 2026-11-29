pub const CREATE_ACCOUNTS: &str = include_str!("sql/create_accounts.sql");
pub const CREATE_JOURNALS: &str = include_str!("sql/create_journals.sql");
pub const CREATE_TAGS: &str = include_str!("sql/create_tags.sql");
pub const CREATE_TAGS_FEEDBACK: &str = include_str!("sql/create_tags_feedback.sql");
pub const CREATE_TRANSACTIONS: &str = include_str!("sql/create_transactions.sql");
pub const CREATE_TRANSACTIONS_TAGS: &str = include_str!("sql/create_transactions_tags.sql");

pub const INSERT_ACCOUNT: &str = include_str!("sql/insert_account.sql");
pub const SELECT_ACCOUNTS: &str = include_str!("sql/select_accounts.sql");
pub const SELECT_ACCOUNT: &str = include_str!("sql/select_account.sql");
pub const UPDATE_ACCOUNT: &str = include_str!("sql/update_account.sql");
pub const DELETE_ACCOUNT: &str = include_str!("sql/delete_account.sql");

pub const INSERT_TAG: &str = include_str!("sql/insert_tag.sql");
pub const SELECT_TAGS: &str = include_str!("sql/select_tags.sql");
pub const SELECT_TAG: &str = include_str!("sql/select_tag.sql");
pub const UPDATE_TAG: &str = include_str!("sql/update_tag.sql");
pub const DELETE_TAG: &str = include_str!("sql/delete_tag.sql");
