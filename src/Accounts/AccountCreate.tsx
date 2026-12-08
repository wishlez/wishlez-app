import {Layout} from '@/components/Layout.tsx';
import type {CreateOrUpdateAccountRequest} from '@/components/types/CreateOrUpdateAccountRequest.ts';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {AccountForm} from '@/src/Accounts/AccountForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';

export const AccountCreate: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const parent = PortfolioMenuEvent.account_list;
    const navParent = useNavParent(parent);

    return (
        <Layout parent={parent} title={t('accounts.create_account')}>
            <AccountForm
                onSubmit={async (values) => {
                    const request: CreateOrUpdateAccountRequest = {
                        id: null,
                        ...values,
                        isBuiltIn: false,
                        openingBalance: Math.round(values.openingBalance * 100)
                    };
                    await invoke('create_account', {request});
                    navigate(navParent);
                }}
                submitButtonText={t('accounts.create_account')}
            />
        </Layout>
    );
};
