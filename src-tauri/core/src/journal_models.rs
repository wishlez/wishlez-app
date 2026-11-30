use super::traits::WithNewId;
use super::transaction_models::{
    CreateOrUpdateTransactionRequest, Transaction, TransactionExtended,
};

#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct Journal {
    pub id: Option<String>,
    pub description: Option<String>,
    pub transactions: Vec<Transaction>,
}

pub trait MapTransactions {
    fn map_transactions(self) -> Vec<Journal>;
}

impl MapTransactions for Vec<TransactionExtended> {
    fn map_transactions(self) -> Vec<Journal> {
        let mut journals: Vec<Journal> = Vec::new();

        for flat in self {
            let transaction = flat.transaction;

            if let Some(journal) = journals.iter_mut().find(|j| j.id == flat.journal_id) {
                journal.transactions.push(transaction);
            } else {
                journals.push(Journal {
                    id: flat.journal_id,
                    description: flat.journal_description,
                    transactions: vec![transaction],
                });
            }
        }

        journals
    }
}

#[derive(Clone)]
#[cfg_attr(
    feature = "serde",
    derive(serde::Serialize, serde::Deserialize),
    serde(rename_all = "camelCase")
)]
#[cfg_attr(feature = "ts", derive(ts_rs::TS), ts(export))]
pub struct CreateOrUpdateJournalRequest {
    pub id: Option<String>,
    pub description: String,
    pub transactions: Vec<CreateOrUpdateTransactionRequest>,
}

impl WithNewId for CreateOrUpdateJournalRequest {
    fn id_mut(&mut self) -> &mut Option<String> {
        &mut self.id
    }
}
