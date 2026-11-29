use super::defined_menu::DefinedMenu;

pub struct LauncherMenu(DefinedMenu);

impl LauncherMenu {
    pub fn new(app: &tauri::AppHandle) -> tauri::Result<Self> {
        Ok(Self(DefinedMenu::from_json(
            app,
            include_str!("menu_launcher.json"),
        )?))
    }

    pub fn menu(&self) -> &tauri::menu::Menu<tauri::Wry> {
        self.0.menu()
    }

    pub fn attach(&self, window: &tauri::WebviewWindow) -> tauri::Result<()> {
        self.0.attach(window)
    }
}
