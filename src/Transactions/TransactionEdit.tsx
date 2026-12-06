import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import type {Journal} from '@/components/types/Journal.ts';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TransactionDetailedForm} from '@/src/Transactions/TransactionDetailedForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {ask} from '@tauri-apps/plugin-dialog';
import {FC, useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router';

export const TransactionEdit: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {id} = useParams();
    const [journal, setJournal] = useState<Journal | null>(null);
    const parent = PortfolioMenuEvent.transaction_list;
    const navParent = useNavParent(parent);

    useEffect(() => {
        invoke<Journal>('read_journal', {id})
            .then(setJournal)
            .catch(showError);
    }, [id]);

    const detachTransaction = useCallback(async (row: CreateOrUpdateTransactionRequest): Promise<boolean> => {
        const confirmed = await ask(t('transactions.detach_confirmation', {description: row.description}), {
            title: t('transactions.detach_title'),
            kind: 'warning'
        });
        if (!confirmed) return false;

        try {
            await invoke('update_transaction', {request: {...row, journalId: null}});
            return true;
        } catch (error) {
            showError(error);
            return false;
        }
    }, [t]);

    return (
        <Layout parent={parent} title={t('transactions.edit_title', {description: journal?.description})}>
            {journal && (
                <TransactionDetailedForm
                    key={journal.id}
                    defaultValues={{
                        description: journal.description ?? '',
                        transactions: journal.transactions?.map((transaction) => ({
                            id: transaction.id,
                            description: transaction.description,
                            amount: transaction.amount,
                            date: transaction.date,
                            accountId: transaction.accountId,
                            journalId: journal.id,
                            approvedTags: transaction.tags ?? []
                        })) ?? []
                    }}
                    onSubmit={async (values) => {
                        const request: CreateOrUpdateJournalRequest = {
                            id: journal.id,
                            description: values.description,
                            transactions: values.transactions.map((transaction) => ({
                                ...transaction,
                                journalId: journal.id
                            }))
                        };

                        await invoke('update_journal', {request});
                        navigate(navParent);
                    }}
                    onSavedRowDelete={detachTransaction}
                    submitButtonText={t('transactions.update_transaction')}
                />
            )}
        </Layout>
    );
};
