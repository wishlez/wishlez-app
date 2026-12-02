import {Layout} from '@/components/Layout.tsx';
import {quickReconcileTransaction} from '@/components/quickReconcileTransaction.ts';
import {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs.tsx';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TransactionDetailedForm} from '@/src/Transactions/TransactionDetailedForm.tsx';
import {TransactionQuickForm} from '@/src/Transactions/TransactionQuickForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';

export const TransactionQuickCreate: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();

    return (
        <Tabs defaultValue={'simple'}>
            <Layout
                parent={PortfolioMenuEvent.transaction_list}
                views={(
                    <TabsList>
                        <TabsTrigger value={'simple'}>{t('transactions.form.simple')}</TabsTrigger>
                        <TabsTrigger value={'detailed'}>{t('transactions.form.detailed')}</TabsTrigger>
                    </TabsList>
                )}
                title={t('transactions.create_transaction')}
            >
                <TabsContent value={'simple'}>
                    <TransactionQuickForm
                        submitButtonText={t('transactions.create_transaction')}
                        onSubmit={async (values) => {
                            await quickReconcileTransaction(values);

                            navigate(`/${PortfolioMenuEvent.transaction_list}`);
                        }}
                    />
                </TabsContent>
                <TabsContent value={'detailed'}>
                    <TransactionDetailedForm
                        submitButtonText={t('transactions.create_transaction')}
                        onSubmit={async (values) => {
                            const request: CreateOrUpdateJournalRequest = {
                                id: null,
                                description: values.description,
                                transactions: values.transactions
                            };
                            await invoke('create_journal', {request});
                            navigate(`/${PortfolioMenuEvent.transaction_list}`);
                        }}
                    />
                </TabsContent>
            </Layout>
        </Tabs>
    );
};
