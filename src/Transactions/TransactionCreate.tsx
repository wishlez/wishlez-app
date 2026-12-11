import {Layout} from '@/components/Layout.tsx';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs.tsx';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {toQuickTransaction} from '@/src/Transactions/toQuickTransaction.ts';
import {TransactionDetailedForm} from '@/src/Transactions/TransactionDetailedForm.tsx';
import {TransactionQuickForm} from '@/src/Transactions/TransactionQuickForm.tsx';
import {useCreateTransaction} from '@/src/Transactions/useCreateTransaction.ts';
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
    const createTransaction = useCreateTransaction(() => navigate(navParent));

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
                        onSubmit={(values) => createTransaction(toQuickTransaction(values))}
                        defaultValues={{accountId}}
                    />
                </TabsContent>
                <TabsContent value={'detailed'}>
                    <TransactionDetailedForm
                        submitButtonText={t('transactions.create_transaction')}
                        onSubmit={(values) => createTransaction({
                            id: null,
                            description: values.description,
                            transactions: values.transactions
                        })}
                    />
                </TabsContent>
            </Layout>
        </Tabs>
    );
};
