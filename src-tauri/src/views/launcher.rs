use super::focus_window;
use crate::state::WindowMenus;
use std::sync::Arc;
use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindowBuilder};
use wishlez_menu::LauncherMenu;

pub(super) const LAUNCHER: &str = "launcher";

fn open_launcher(app: &AppHandle) -> tauri::Result<()> {
    if let Some(window) = app.get_webview_window(LAUNCHER) {
        return focus_window(&window);
    }

    let window =
        WebviewWindowBuilder::new(app, LAUNCHER, WebviewUrl::App("src/launcher.html".into()))
            .title("Wishlez")
            .inner_size(800.0, 600.0)
            .min_inner_size(320.0, 480.0)
            .build()?;

    let menu = Arc::new(LauncherMenu::new(app)?);
    menu.attach(&window)?;
    app.state::<WindowMenus>().set_launcher(menu);

    Ok(())
}

pub fn open_sync(app: &AppHandle) {
    if let Err(error) = open_launcher(&app) {
        eprintln!("Failed to open launcher: {error}");
    }
}

pub fn open(app: &AppHandle) {
    let app = app.clone();
    tauri::async_runtime::spawn(async move {
        open_sync(&app);
    });
}
