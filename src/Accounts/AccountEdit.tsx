import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import {Account} from '@/components/types/Account.ts';
import {CreateOrUpdateAccountRequest} from '@/components/types/CreateOrUpdateAccountRequest.ts';
import {useNavParent} from '@/components/useNavParent.ts';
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
    const parent = PortfolioMenuEvent.account_list;
    const navParent = useNavParent(parent);

    useEffect(() => {
        invoke<Account>('read_account_details', {id})
            .then(setAccount)
            .catch(showError);
    }, [id]);

    return (
        <Layout parent={parent} title={t('accounts.edit_title', {accountName: account?.name})}>
            {account && (
                <AccountForm
                    key={account.id}
                    defaultValues={{
                        name: account.name,
                        accountType: account.accountType,
                        openingBalance: (account.openingBalance ?? 0) / 100
                    }}
                    isBuiltIn={account.isBuiltIn}
                    onSubmit={async (values) => {
                        const request: CreateOrUpdateAccountRequest = {
                            id: account.id,
                            ...values,
                            isBuiltIn: account.isBuiltIn,
                            openingBalance: Math.round(values.openingBalance * 100)
                        };
                        await invoke('update_account', {request});
                        navigate(navParent);
                    }}
                    submitButtonText={t('accounts.update_account')}
                />
            )}
        </Layout>
    );
};
