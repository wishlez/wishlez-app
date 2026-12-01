import {BuiltInAccountIds} from '@/components/builtInAccountIds.ts';
import {Layout} from '@/components/Layout.tsx';
import {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TransactionQuickForm} from '@/src/Transactions/TransactionQuickForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';

export const TransactionQuickCreate: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();

    return (
        <Layout parent={PortfolioMenuEvent.transaction_list} title={t('transactions.create_transaction')}>
            <TransactionQuickForm
                submitButtonText={t('transactions.create_transaction')}
                onSubmit={async (values) => {
                    const toAccountId = {
                        spent: BuiltInAccountIds['cash-expenses'],
                        earned: BuiltInAccountIds['cash-incomes'],
                        transferred: values.toAccountId!
                    }[values.action];
                    const cents = Math.round(values.amount * 100);
                    const sign = values.action === 'earned' ? 1 : -1;
                    const leg = (accountId: string, amount: number) => ({
                        id: null,
                        description: values.description,
                        amount,
                        date: values.date.toISOString(),
                        accountId,
                        journalId: null,
                        approvedTags: []
                    });
                    const request: CreateOrUpdateJournalRequest = {
                        id: null,
                        description: values.description,
                        transactions: [
                            leg(values.accountId, cents * sign),
                            leg(toAccountId, cents * -sign)
                        ]
                    };
                    await invoke('create_journal', {request});
                    navigate(`/${PortfolioMenuEvent.transaction_list}`);
                }}
            />
        </Layout>
    );
};
