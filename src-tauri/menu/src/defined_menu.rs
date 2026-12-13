use super::menu_id::MenuId;
use super::spec;
use std::collections::HashMap;
use tauri::menu::{Menu, MenuBuilder, MenuItem, MenuItemBuilder, Submenu, SubmenuBuilder};
use tauri::{AppHandle, Manager, Wry};

pub struct DefinedMenu {
    menu: Menu<Wry>,
    items: HashMap<MenuId, (MenuItem<Wry>, bool)>,
    #[cfg(target_os = "macos")]
    windows_menu: Option<Submenu<Wry>>,
    #[cfg(target_os = "macos")]
    help_menu: Option<Submenu<Wry>>,
}

impl DefinedMenu {
    pub fn from_json(app: &AppHandle, json: &str) -> tauri::Result<Self> {
        let def: spec::Menu = serde_json::from_str(json).expect("Failed to parse menu JSON");
        let mut items = HashMap::new();
        let mut builder = MenuBuilder::new(app);

        #[cfg(target_os = "macos")]
        let mut windows_menu = None;
        #[cfg(target_os = "macos")]
        let mut help_menu = None;

        #[cfg(target_os = "macos")]
        {
            builder = builder.item(&app_submenu(app)?);
        }

        for section in def.sections {
            let mut sub = SubmenuBuilder::new(app, &section.title);
            for entry in section.entries {
                sub = match entry {
                    spec::Entry::Separator => sub.separator(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Close,
                    } => sub.close_window(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Quit,
                    } => {
                        if cfg!(target_os = "macos") {
                            sub
                        } else {
                            sub.quit()
                        }
                    }
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Undo,
                    } => sub.undo(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Redo,
                    } => sub.redo(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Cut,
                    } => sub.cut(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Copy,
                    } => sub.copy(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::Paste,
                    } => sub.paste(),
                    spec::Entry::Predefined {
                        kind: spec::PredefinedKind::SelectAll,
                    } => sub.select_all(),
                    spec::Entry::Item {
                        id,
                        label,
                        shortcut,
                        enabled,
                    } => {
                        let mut item_builder =
                            MenuItemBuilder::with_id(id.as_str(), label).enabled(enabled);
                        if let Some(shortcut) = shortcut {
                            item_builder = item_builder.accelerator(shortcut);
                        }
                        let item = item_builder.build(app)?;
                        let sub = sub.item(&item);
                        items.insert(id, (item, enabled));
                        sub
                    }
                };
            }

            let sub = sub.build()?;

            #[cfg(target_os = "macos")]
            match section.role {
                Some(spec::MenuRole::Window) => windows_menu = Some(sub.clone()),
                Some(spec::MenuRole::Help) => help_menu = Some(sub.clone()),
                None => {}
            }

            builder = builder.item(&sub);
        }
        Ok(Self {
            menu: builder.build()?,
            items,
            #[cfg(target_os = "macos")]
            windows_menu,
            #[cfg(target_os = "macos")]
            help_menu,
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
        {
            window.app_handle().set_menu(self.menu.clone())?;
            if let Some(menu) = &self.windows_menu {
                menu.set_as_windows_menu_for_nsapp()?;
            }
            if let Some(menu) = &self.help_menu {
                menu.set_as_help_menu_for_nsapp()?;
            }
        }

        #[cfg(not(target_os = "macos"))]
        window.set_menu(self.menu.clone())?;

        Ok(())
    }
}

#[cfg(target_os = "macos")]
fn app_submenu(app: &AppHandle) -> tauri::Result<tauri::menu::Submenu<Wry>> {
    let about = MenuItemBuilder::with_id(MenuId::OpenAbout.as_str(), "About Wishlez").build(app)?;

    SubmenuBuilder::new(app, &app.package_info().name)
        .item(&about)
        .separator()
        .services()
        .separator()
        .hide()
        .hide_others()
        .separator()
        .quit()
        .build()
}
