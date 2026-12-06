import {Layout} from '@/components/Layout.tsx';
import {quickReconcileTransaction} from '@/components/quickReconcileTransaction.ts';
import {CreateOrUpdateJournalRequest} from '@/components/types/CreateOrUpdateJournalRequest.ts';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs.tsx';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TransactionDetailedForm} from '@/src/Transactions/TransactionDetailedForm.tsx';
import {TransactionQuickForm} from '@/src/Transactions/TransactionQuickForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useSearchParams} from 'react-router';

export const TransactionCreate: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const parent = PortfolioMenuEvent.transaction_list;
    const navParent = useNavParent(parent);
    const [params] = useSearchParams();
    const accountId = params.get('accountId') ?? undefined;

    return (
        <Tabs defaultValue={'simple'}>
            <Layout
                parent={parent}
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
                            navigate(navParent);
                        }}
                        defaultValues={{accountId}}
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
                            navigate(navParent);
                        }}
                    />
                </TabsContent>
            </Layout>
        </Tabs>
    );
};
