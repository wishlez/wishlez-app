import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import {Transaction} from '@/components/types/Transaction.ts';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TransactionEntryForm} from '@/src/Transactions/TransactionEntryForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router';

export const TransactionEntryEdit: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {id} = useParams();
    const [transaction, setTransaction] = useState<Transaction | null>(null);
    const parent = PortfolioMenuEvent.transaction_list;
    const navParent = useNavParent(parent);

    useEffect(() => {
        invoke<Transaction>('read_transaction', {id})
            .then(setTransaction)
            .catch(showError);
    }, [id]);

    return (
        <Layout parent={parent} title={t('transactions.edit_title', {description: transaction?.description})}>
            {transaction && (
                <TransactionEntryForm
                    key={transaction.id}
                    defaultValues={{
                        description: transaction.description,
                        accountId: transaction.accountId,
                        date: new Date(transaction.date),
                        amount: Math.abs(transaction.amount) / 100,
                        type: transaction.amount >= 0 ? 'credit' : 'debit'
                    }}
                    onSubmit={async (values) => {
                        const request: CreateOrUpdateTransactionRequest = {
                            id: transaction.id,
                            description: values.description,
                            amount: Math.round(values.amount * 100) * (values.type === 'credit' ? 1 : -1),
                            date: values.date.toISOString(),
                            accountId: values.accountId,
                            journalId: transaction.journalId,
                            approvedTags: transaction.tags ?? []
                        };
                        await invoke('update_transaction', {request});
                        navigate(navParent);
                    }}
                    submitButtonText={t('transactions.update_transaction')}
                />
            )}
        </Layout>
    );
};
