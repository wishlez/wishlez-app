use wishlez_core::account::{Account, CreateOrUpdateAccountRequest};
use wishlez_core::journal::{CreateOrUpdateJournalRequest, Journal};
use wishlez_core::tag::{CreateOrUpdateTagRequest, Tag};
use wishlez_core::transaction::{CreateOrUpdateTransactionRequest, Transaction};

macro_rules! core_command {
    ($module:ident :: $name:ident ( $($arg:ident : $ty:ty),* ) -> $ret:ty) => {
        #[tauri::command]
        pub async fn $name(
            portfolio: crate::state::CurrentPortfolio
            $(, $arg: $ty)*
        ) -> Result<$ret, crate::error::WishlezError> {
            portfolio.with_tx(|tx| Ok(wishlez_core::$module::$name(tx $(, $arg)*)?))
        }
    };
}

macro_rules! extend_core_commands {
    ($($handler:ident)::+; $($extra:path),* $(,)?) => {
        $($handler)::+![
            $crate::commands::read_accounts,
            $crate::commands::read_account,
            $crate::commands::read_account_details,
            $crate::commands::create_account,
            $crate::commands::update_account,
            $crate::commands::delete_account,
            //
            $crate::commands::read_tags,
            $crate::commands::read_tag,
            $crate::commands::create_tag,
            $crate::commands::update_tag,
            $crate::commands::delete_tag,
            //
            $crate::commands::read_journals,
            $crate::commands::read_journal,
            $crate::commands::create_journal,
            $crate::commands::update_journal,
            $crate::commands::delete_journal,
            //
            $crate::commands::read_transactions_without_journal,
            $crate::commands::read_matching_transactions,
            $crate::commands::read_transaction,
            $crate::commands::create_transactions,
            $crate::commands::update_transaction,
            $crate::commands::delete_transaction,
            $($extra),*
        ]
    };
}

pub(crate) use extend_core_commands;

core_command!(account::read_accounts() -> Vec<Account>);
core_command!(account::read_account(id: String) -> Account);
core_command!(account::read_account_details(id: String) -> Account);
core_command!(account::create_account(request: CreateOrUpdateAccountRequest) -> ());
core_command!(account::update_account(request: CreateOrUpdateAccountRequest) -> ());
core_command!(account::delete_account(id: String) -> ());

core_command!(tag::read_tags() -> Vec<Tag>);
core_command!(tag::read_tag(name: String) -> Tag);
core_command!(tag::create_tag(request: CreateOrUpdateTagRequest) -> ());
core_command!(tag::update_tag(name: String, request: CreateOrUpdateTagRequest) -> ());
core_command!(tag::delete_tag(name: String) -> ());

core_command!(journal::read_journals() -> Vec<Journal>);
core_command!(journal::read_journal(id: String) -> Journal);
core_command!(journal::create_journal(request: CreateOrUpdateJournalRequest) -> ());
core_command!(journal::update_journal(request: CreateOrUpdateJournalRequest) -> ());
core_command!(journal::delete_journal(id: String, cascade: bool) -> ());

core_command!(transaction::read_transactions_without_journal() -> Vec<Transaction>);
core_command!(
    transaction::read_matching_transactions(date: String, amount: i64) -> Vec<Transaction>
);
core_command!(transaction::read_transaction(id: String) -> Transaction);
core_command!(transaction::create_transactions(request: Vec<CreateOrUpdateTransactionRequest>) -> ());
core_command!(transaction::update_transaction(request: CreateOrUpdateTransactionRequest) -> ());
core_command!(transaction::delete_transaction(id: String) -> ());
