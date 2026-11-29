mod account_models;
mod account_type_models;
mod sql;
mod traits;

pub mod account;
pub mod portfolio;

pub type WishlezError = rusqlite::Error;
