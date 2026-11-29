use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use wishlez_menu::{LauncherMenu, PortfolioMenu};

#[derive(Default)]
pub struct WindowMenus {
    portfolios: Mutex<HashMap<String, Arc<PortfolioMenu>>>,
    launcher: Mutex<Option<Arc<LauncherMenu>>>,
}

impl WindowMenus {
    pub fn insert_portfolio(&self, label: &str, menu: Arc<PortfolioMenu>) {
        self.portfolios
            .lock()
            .unwrap()
            .insert(label.to_string(), menu);
    }

    pub fn portfolio(&self, label: &str) -> Option<Arc<PortfolioMenu>> {
        self.portfolios.lock().unwrap().get(label).cloned()
    }

    pub fn remove_portfolio(&self, label: &str) {
        self.portfolios.lock().unwrap().remove(label);
    }

    pub fn set_launcher(&self, menu: Arc<LauncherMenu>) {
        *self.launcher.lock().unwrap() = Some(menu);
    }

    pub fn launcher(&self) -> Option<Arc<LauncherMenu>> {
        self.launcher.lock().unwrap().clone()
    }
}
