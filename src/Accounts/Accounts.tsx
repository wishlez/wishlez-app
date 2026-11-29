import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {Account} from '@/components/types/Account.ts';
import {Button} from '@/components/ui/button.tsx';
import {Tabs, TabsList, TabsTrigger} from '@/components/ui/tabs.tsx';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {usePortfolioNavToggle} from '@/components/usePortfolioNavToggle.ts';
import {IconPlus} from '@tabler/icons-react';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, Account>();

const accountColumns = columnHelper.columns([
    columnHelper.accessor('name', {header: 'Name'}),
    columnHelper.accessor('accountType', {header: 'Type'})
]);

export const Accounts: FC = () => {
    const {t} = useTranslation();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [activeTab, setActiveTab] = useState<'user' | 'builtin' | 'all'>('user');
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    const createAccount = usePortfolioNavHandler(PortfolioMenuEvent.account_create);

    useEffect(() => {
        invoke<Account[]>('read_accounts').then(setAccounts).catch(showError);
    }, []);

    const showBuiltin = activeTab === 'builtin';
    const filteredAccounts = activeTab === 'all' ?
        accounts :
        accounts.filter(account => account.isBuiltIn === showBuiltin);

    const selected = filteredAccounts.find(account => rowSelection[account.id]);

    usePortfolioNavToggle(PortfolioMenuEvent.account_edit, selected != null && !selected.isBuiltIn);
    usePortfolioNavToggle(PortfolioMenuEvent.account_delete, selected != null && !selected.isBuiltIn);

    return (
        <Tabs defaultValue={activeTab} onValueChange={(value) => setActiveTab(value)}>
            <Layout
                title={t('accounts.list_title')}
                views={
                    <TabsList>
                        <TabsTrigger value={'user'}>{t('accounts.user_accounts')}</TabsTrigger>
                        <TabsTrigger value={'builtin'}>{t('accounts.builtin_accounts')}</TabsTrigger>
                        <TabsTrigger value={'all'}>{t('accounts.all_accounts')}</TabsTrigger>
                    </TabsList>
                }
                actions={
                    <Button variant={'link'} onClick={createAccount}>
                        <IconPlus stroke={2}/>
                        {t('accounts.create_account')}
                    </Button>
                }
            >
                <DataTable
                    columns={accountColumns}
                    data={filteredAccounts}
                    getRowId={account => account.id}
                    rowSelection={rowSelection}
                    onRowSelectionChange={setRowSelection}/>
            </Layout>
        </Tabs>
    );
};
