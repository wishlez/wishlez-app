use super::focus_window;
use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindowBuilder};

pub(super) const ABOUT: &str = "about";

fn open_about(app: &AppHandle) -> tauri::Result<()> {
    if let Some(window) = app.get_webview_window(ABOUT) {
        return focus_window(&window);
    }

    WebviewWindowBuilder::new(app, ABOUT, WebviewUrl::App("src/about.html".into()))
        .title("Wishlez - About")
        .inner_size(320.0, 320.0)
        .min_inner_size(320.0, 320.0)
        .max_inner_size(320.0, 320.0)
        .resizable(false)
        .maximizable(false)
        .minimizable(false)
        .build()?;

    Ok(())
}

pub fn open_sync(app: &AppHandle) {
    if let Err(error) = open_about(&app) {
        eprintln!("Failed to open about: {error}");
    }
}

pub fn open(app: &AppHandle) {
    let app = app.clone();
    tauri::async_runtime::spawn(async move {
        open_sync(&app);
    });
}
