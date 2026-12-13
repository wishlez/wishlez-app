import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import {showSuccess} from '@/components/showSuccess.ts';
import type {Account} from '@/components/types/Account.ts';
import type {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {ImportForm} from '@/src/Import/ImportForm.tsx';
import {ImportOpen} from '@/src/Import/ImportOpen.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';

export const ImportTransactions: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const parent = PortfolioMenuEvent.transaction_list;
    const navParent = useNavParent(parent);
    const [rows, setRows] = useState<string[][]>([]);
    const [accounts, setAccounts] = useState<Account[]>([]);

    useEffect(() => {
        invoke<Account[]>('read_accounts').then(setAccounts).catch(showError);
    }, []);

    const onSubmit = async (requests: CreateOrUpdateTransactionRequest[]) => {
        await invoke('create_transactions', {request: requests});
        showSuccess(t('import.success', {count: requests.length}));
        navigate(navParent);
    };

    return (
        <Layout parent={parent} title={t('import.title')}>
            {rows.length === 0 ? (
                <ImportOpen onRows={setRows}/>
            ) : (
                <ImportForm
                    rows={rows}
                    accounts={accounts}
                    onSubmit={onSubmit}
                    onCancel={() => setRows([])}
                />
            )}
        </Layout>
    );
};
