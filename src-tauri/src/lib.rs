mod app;
mod commands;
mod error;
mod menu;
mod portfolio;
mod state;
mod views;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        //
        // init states
        //
        .manage(menu::ActiveWindow::default())
        .manage(state::OpenPortfolios::default())
        .manage(state::ReopenLauncher::default())
        .manage(state::WindowMenus::default())
        //
        // plugins
        //
        .plugin(tauri_plugin_single_instance::init(app::handle_singleton))
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        //
        // events
        //
        .on_menu_event(menu::handle_event)
        .on_window_event(views::handle_event)
        //
        // frontend handlers
        //
        .invoke_handler(commands::extend_core_commands!(
            tauri::generate_handler;
            menu::set_portfolio_menu_enabled,
            menu::reset_portfolio_menu,
            views::portfolio::create_portfolio,
            views::portfolio::access_portfolio,
        ))
        //
        // application build
        //
        .setup(app::setup)
        .build(tauri::generate_context!())
        .expect("error while running tauri application")
        //
        // application run
        //
        .run(app::handle_runtime_events);
}
