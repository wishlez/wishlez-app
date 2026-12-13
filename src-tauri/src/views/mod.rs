use crate::{menu, state};
use tauri::Manager;

pub mod about;
pub mod launcher;
pub mod portfolio;

fn focus_window(window: &tauri::WebviewWindow) -> tauri::Result<()> {
    window.unminimize()?;
    window.set_always_on_top(true)?;
    window.set_focus()?;
    window
        .app_handle()
        .state::<menu::ActiveWindow>()
        .set(window.label());
    window.set_always_on_top(false)
}

pub fn handle_event(window: &tauri::Window, event: &tauri::WindowEvent) {
    match event {
        tauri::WindowEvent::Focused(true) => {
            let app = window.app_handle();
            app.state::<menu::ActiveWindow>().set(window.label());

            #[cfg(target_os = "macos")]
            if let Some(view) = app.get_webview_window(window.label()) {
                let menus = app.state::<state::WindowMenus>();
                let result = if window.label() == launcher::LAUNCHER {
                    menus.launcher().map(|menu| menu.attach(&view))
                } else {
                    menus
                        .portfolio(window.label())
                        .map(|menu| menu.attach(&view))
                };

                if let Some(Err(err)) = result {
                    eprintln!("Failed to set menu: {:?}", err);
                }
            }
        }
        tauri::WindowEvent::Focused(false) if window.label() == about::ABOUT => {
            if let Err(error) = window.close() {
                eprintln!("Failed to close about window: {error}");
            }
        }
        tauri::WindowEvent::Destroyed if window.label().starts_with("portfolio-") => {
            let app = window.app_handle();
            app.state::<state::WindowMenus>()
                .remove_portfolio(window.label());

            if app
                .state::<state::OpenPortfolios>()
                .remove_and_check_empty(window.label())
            {
                app.state::<state::ReopenLauncher>().request();
            }
        }
        _ => {}
    }
}
