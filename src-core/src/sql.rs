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

pub const INSERT_JOURNAL: &str = include_str!("sql/insert_journal.sql");
pub const SELECT_JOURNAL: &str = include_str!("sql/select_journal.sql");
pub const UPDATE_JOURNAL: &str = include_str!("sql/update_journal.sql");
pub const DELETE_JOURNAL: &str = include_str!("sql/delete_journal.sql");

pub const UPSERT_TRANSACTION: &str = include_str!("sql/upsert_transaction.sql");

pub const DELETE_TRANSACTION: &str = include_str!("sql/delete_transaction.sql");
pub const DELETE_TRANSACTIONS_BUILT_IN_JOURNAL: &str =
    include_str!("sql/delete_transactions_built_in_journal.sql");
pub const DELETE_TRANSACTIONS_OF_JOURNAL: &str =
    include_str!("sql/delete_transactions_of_journal.sql");

pub const SELECT_TRANSACTION: &str = include_str!("sql/select_transaction.sql");
pub const SELECT_TRANSACTIONS: &str = include_str!("sql/select_transactions.sql");
pub const SELECT_TRANSACTIONS_OF_ACCOUNT: &str =
    include_str!("sql/select_transactions_of_account.sql");
pub const SELECT_TRANSACTIONS_OF_JOURNAL: &str =
    include_str!("sql/select_transactions_of_journal.sql");
pub const SELECT_TRANSACTIONS_WITHOUT_JOURNAL: &str =
    include_str!("sql/select_transactions_without_journal.sql");
pub const SELECT_MATCHING_TRANSACTIONS: &str = include_str!("sql/select_matching_transactions.sql");
pub const SELECT_TRANSACTIONS_OF_TAGS: &str = include_str!("sql/select_transactions_of_tags.sql");

pub const INSERT_TRANSACTION_TAG: &str = include_str!("sql/insert_transaction_tag.sql");
pub const SELECT_TRANSACTION_TAGS: &str = include_str!("sql/select_transaction_tags.sql");
pub const DELETE_TRANSACTION_TAG: &str = include_str!("sql/delete_transaction_tag.sql");
