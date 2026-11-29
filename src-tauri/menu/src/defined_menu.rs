use super::menu_id::MenuId;
use super::spec::PredefinedKind;
use std::collections::HashMap;
use tauri::menu::{Menu, MenuBuilder, MenuItem, MenuItemBuilder, SubmenuBuilder};
use tauri::{AppHandle, Manager, Wry};

pub struct DefinedMenu {
    menu: Menu<Wry>,
    items: HashMap<MenuId, (MenuItem<Wry>, bool)>,
}

impl DefinedMenu {
    pub fn from_json(app: &AppHandle, json: &str) -> tauri::Result<Self> {
        let def: crate::spec::Menu = serde_json::from_str(json).expect("Failed to parse menu JSON");
        let mut items = HashMap::new();
        let mut builder = MenuBuilder::new(app);

        #[cfg(target_os = "macos")]
        {
            builder = builder.item(&app_submenu(app)?);
        }

        for section in def.sections {
            let mut sub = SubmenuBuilder::new(app, &section.title);
            for entry in section.entries {
                sub = match entry {
                    crate::spec::Entry::Separator => sub.separator(),
                    crate::spec::Entry::Predefined {
                        kind: PredefinedKind::Close,
                    } => sub.close_window(),
                    crate::spec::Entry::Predefined {
                        kind: PredefinedKind::Quit,
                    } => {
                        if cfg!(target_os = "macos") {
                            sub
                        } else {
                            sub.quit()
                        }
                    }
                    crate::spec::Entry::Item {
                        id,
                        label,
                        shortcut,
                        enabled,
                    } => {
                        let mut item_builder =
                            MenuItemBuilder::with_id(id.as_str(), label).enabled(enabled);
                        if let Some(s) = shortcut {
                            item_builder = item_builder.accelerator(s);
                        }
                        let item = item_builder.build(app)?;
                        let sub = sub.item(&item);
                        items.insert(id, (item, enabled));
                        sub
                    }
                };
            }
            builder = builder.item(&sub.build()?);
        }
        Ok(Self {
            menu: builder.build()?,
            items,
        })
    }

    pub fn menu(&self) -> &Menu<Wry> {
        &self.menu
    }

    pub fn set_enabled(&self, id: MenuId, enabled: bool) -> tauri::Result<()> {
        match self.items.get(&id) {
            Some((item, _)) => item.set_enabled(enabled),
            None => Ok(()),
        }
    }

    pub fn reset(&self) -> tauri::Result<()> {
        self.items
            .values()
            .try_for_each(|(item, default)| item.set_enabled(*default))
    }

    pub fn attach(&self, window: &tauri::WebviewWindow) -> tauri::Result<()> {
        #[cfg(target_os = "macos")]
        window.app_handle().set_menu(self.menu.clone())?;

        #[cfg(not(target_os = "macos"))]
        window.set_menu(self.menu.clone())?;

        Ok(())
    }
}

#[cfg(target_os = "macos")]
fn app_submenu(app: &AppHandle) -> tauri::Result<tauri::menu::Submenu<Wry>> {
    SubmenuBuilder::new(app, &app.package_info().name)
        .about(None)
        .separator()
        .services()
        .separator()
        .hide()
        .hide_others()
        .separator()
        .quit()
        .build()
}
