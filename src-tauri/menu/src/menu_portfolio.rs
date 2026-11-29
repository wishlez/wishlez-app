use super::defined_menu::DefinedMenu;
use super::menu_id::MenuId;

pub struct PortfolioMenu(DefinedMenu);

impl PortfolioMenu {
    pub fn new(app: &tauri::AppHandle) -> tauri::Result<Self> {
        Ok(Self(DefinedMenu::from_json(
            app,
            include_str!("menu_portfolio.json"),
        )?))
    }

    pub fn menu(&self) -> &tauri::menu::Menu<tauri::Wry> {
        self.0.menu()
    }

    pub fn reset(&self) -> tauri::Result<()> {
        self.0.reset()
    }

    pub fn set_enabled(&self, id: MenuId, enabled: bool) -> tauri::Result<()> {
        self.0.set_enabled(id, enabled)
    }

    pub fn attach(&self, window: &tauri::WebviewWindow) -> tauri::Result<()> {
        self.0.attach(window)
    }
}
