use wishlez_core::account::{Account, CreateOrUpdateAccountRequest};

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
            $crate::commands::create_account,
            $crate::commands::update_account,
            $crate::commands::delete_account,
            $($extra),*
        ]
    };
}

pub(crate) use extend_core_commands;

core_command!(account::read_accounts() -> Vec<Account>);
core_command!(account::read_account(id: String) -> Account);
core_command!(account::create_account(request: CreateOrUpdateAccountRequest) -> ());
core_command!(account::update_account(request: CreateOrUpdateAccountRequest) -> ());
core_command!(account::delete_account(id: String) -> ());
