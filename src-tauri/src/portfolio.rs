use crate::error::WishlezError;
use rusqlite::Connection;
use wishlez_core::portfolio::SCHEMA_VERSION;

pub struct Portfolio {
    conn: Connection,
}

impl Portfolio {
    pub fn create(path: &str) -> Result<Self, WishlezError> {
        if std::path::Path::new(path).exists() {
            std::fs::remove_file(path)?;
        }

        let mut portfolio = Self::connect(path)?;

        portfolio.with_tx(|tx| Ok(wishlez_core::portfolio::create_portfolio(tx)?))?;

        Ok(portfolio)
    }

    pub fn open(path: &str) -> Result<Self, WishlezError> {
        let mut portfolio = Self::connect(path)?;

        let version: i32 = portfolio
            .with_tx(|tx| Ok(tx.query_row("PRAGMA user_version", [], |row| row.get(0))?))?;

        if version != SCHEMA_VERSION {
            return Err(WishlezError::GeneralError {
                code: "0004".to_string(),
                message: format!("Not a Wishlez portfolio (version {version})"),
            });
        }

        Ok(portfolio)
    }

    pub fn with_tx<T>(
        &mut self,
        runnable: impl FnOnce(&rusqlite::Transaction) -> Result<T, WishlezError>,
    ) -> Result<T, WishlezError> {
        let tx = self.conn.transaction()?;
        let result = runnable(&tx)?;
        tx.commit()?;

        Ok(result)
    }

    fn connect(path: &str) -> Result<Self, WishlezError> {
        let conn = Connection::open(path)?;
        conn.pragma_update(None, "foreign_keys", true)?;
        Ok(Self { conn })
    }
}
