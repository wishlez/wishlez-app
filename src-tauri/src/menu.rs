use crate::views::about;
use crate::views::launcher;
use std::sync::Mutex;
use tauri::{AppHandle, Emitter, Manager, menu::MenuEvent};
use wishlez_menu::MenuId;

#[derive(Default)]
pub struct ActiveWindow(Mutex<Option<String>>);

impl ActiveWindow {
    pub fn set(&self, label: &str) {
        *self.0.lock().unwrap() = Some(label.to_string());
    }
    fn get(&self) -> Option<String> {
        self.0.lock().unwrap().clone()
    }
}

pub fn handle_event(app: &AppHandle, event: MenuEvent) {
    if event.id().as_ref() == MenuId::OpenFileLauncher.as_str() {
        launcher::open(app);
        return;
    }

    if event.id().as_ref() == MenuId::OpenAbout.as_str() {
        about::open(app);
        return;
    }

    let Some(label) = app.state::<ActiveWindow>().get() else {
        return;
    };

    let name = format!("menu:{}", event.id().as_ref());
    if let Err(error) = app.emit_to(label.as_str(), &name, ()) {
        eprintln!("Failed to emit {name}: {error}");
    }
}

#[tauri::command]
pub fn set_portfolio_menu_enabled(
    window: tauri::WebviewWindow,
    menus: tauri::State<crate::state::WindowMenus>,
    id: MenuId,
    enabled: bool,
) -> tauri::Result<()> {
    if let Some(menu) = menus.portfolio(window.label()) {
        menu.set_enabled(id, enabled)?;
    }
    Ok(())
}

#[tauri::command]
pub fn reset_portfolio_menu(
    window: tauri::WebviewWindow,
    menus: tauri::State<crate::state::WindowMenus>,
) -> tauri::Result<()> {
    if let Some(menu) = menus.portfolio(window.label()) {
        menu.reset()?;
    }
    Ok(())
}
