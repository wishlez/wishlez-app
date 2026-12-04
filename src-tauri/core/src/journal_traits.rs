use super::WishlezError;
use super::journal::read_journal_row;
use super::journal_models::Journal;
use super::transaction_models::Transaction;

pub trait IntoJournals {
    fn into_journals(self) -> Vec<Journal>;
}

impl IntoJournals for Vec<Transaction> {
    fn into_journals(self) -> Vec<Journal> {
        let mut journals: Vec<Journal> = Vec::new();

        for mut transaction in self {
            match transaction.journal.take() {
                None => journals.push(Journal {
                    id: None,
                    description: None,
                    transactions: Some(vec![transaction]),
                }),
                Some(mut journal) => {
                    match journals
                        .iter_mut()
                        .find(|existing| existing.id == journal.id)
                    {
                        Some(existing) => existing
                            .transactions
                            .get_or_insert_with(Vec::new)
                            .push(transaction),
                        None => {
                            journal.transactions = Some(vec![transaction]);
                            journals.push(journal);
                        }
                    }
                }
            }
        }

        journals
    }
}

pub trait WithJournal {
    fn journal_id(&self) -> Option<&str>;
    fn set_journal(&mut self, journal: Journal);
}

pub trait MapJournal {
    type Output;
    fn map_journal(self, tx: &rusqlite::Transaction) -> Result<Self::Output, WishlezError>;
}

impl<Item: WithJournal> MapJournal for Item {
    type Output = Item;
    fn map_journal(mut self, tx: &rusqlite::Transaction) -> Result<Item, WishlezError> {
        if let Some(journal_id) = self.journal_id() {
            let journal = read_journal_row(tx, journal_id.to_string())?;
            self.set_journal(journal);
        }
        Ok(self)
    }
}

impl<Item: WithJournal> MapJournal for Vec<Item> {
    type Output = Vec<Item>;
    fn map_journal(self, tx: &rusqlite::Transaction) -> Result<Vec<Item>, WishlezError> {
        self.into_iter().map(|item| item.map_journal(tx)).collect()
    }
}
