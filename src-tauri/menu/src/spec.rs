use super::menu_id::MenuId;
use serde::Deserialize;

#[derive(Deserialize)]
pub struct Menu {
    pub sections: Vec<Section>,
}

#[derive(Deserialize)]
pub struct Section {
    pub title: String,
    pub entries: Vec<Entry>,
}

#[derive(Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum Entry {
    Item {
        id: MenuId,
        label: String,
        shortcut: Option<String>,
        #[serde(default = "yes")]
        enabled: bool,
    },
    Separator,
    Predefined {
        kind: PredefinedKind,
    },
}

#[derive(Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PredefinedKind {
    Close,
    Quit,
}

fn yes() -> bool {
    true
}
