use super::WishlezError;
use super::account_models::{BuiltinAccountId, CreateOrUpdateAccountRequest};
use super::journal::{create_journal, delete_journal};
use super::journal_models::CreateOrUpdateJournalRequest;
use super::transaction_models::CreateOrUpdateTransactionRequest;

const OPENING_BALANCE_DATE: &str = "1970-01-01T00:00:00.000";

pub fn upsert_opening_balance(
    tx: &rusqlite::Transaction,
    request: &CreateOrUpdateAccountRequest,
) -> Result<(), WishlezError> {
    let description = format!("Opening Balance: {}", request.name);
    let id = request.id.clone().unwrap();

    delete_journal(tx, id.clone(), true)?;

    if request.opening_balance != 0 {
        create_journal(
            tx,
            CreateOrUpdateJournalRequest {
                id: Some(id.clone()),
                description: description.clone(),
                transactions: vec![
                    CreateOrUpdateTransactionRequest {
                        id: None,
                        account_id: id,
                        amount: request.opening_balance,
                        description: description.clone(),
                        date: OPENING_BALANCE_DATE.to_string(),
                        journal_id: None,
                        approved_tags: vec![],
                    },
                    CreateOrUpdateTransactionRequest {
                        id: None,
                        account_id: BuiltinAccountId::OpeningBalances.as_str(),
                        amount: -request.opening_balance,
                        description: description.clone(),
                        date: OPENING_BALANCE_DATE.to_string(),
                        journal_id: None,
                        approved_tags: vec![],
                    },
                ],
            },
        )?;
    }

    Ok(())
}
