import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import {Account} from '@/components/types/Account.ts';
import {CreateOrUpdateAccountRequest} from '@/components/types/CreateOrUpdateAccountRequest.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {AccountForm} from '@/src/Accounts/AccountForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router';

export const AccountEdit: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {id} = useParams();
    const [account, setAccount] = useState<Account | null>(null);

    useEffect(() => {
        invoke<Account>('read_account', {id})
            .then(setAccount)
            .catch(showError);
    }, [id]);

    return (
        <Layout parent={PortfolioMenuEvent.account_list} title={t('accounts.edit_title', {accountName: account?.name})}>
            {account && (
                <AccountForm
                    key={account.id}
                    defaultValues={{name: account.name, accountType: account.accountType}}
                    isBuiltIn={account.isBuiltIn}
                    onSubmit={async (values) => {
                        const request: CreateOrUpdateAccountRequest = {id: account.id, isBuiltIn: account.isBuiltIn, ...values};
                        await invoke('update_account', {request});
                        navigate(`/${PortfolioMenuEvent.account_list}`);
                    }}
                    submitButtonText={t('accounts.update_account')}
                />
            )}
        </Layout>
    );
};
