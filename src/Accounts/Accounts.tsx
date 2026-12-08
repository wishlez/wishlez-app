import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {Account} from '@/components/types/Account.ts';
import {Button} from '@/components/ui/button.tsx';
import {ContextMenuItem, ContextMenuSeparator} from '@/components/ui/context-menu.tsx';
import {Tabs, TabsList, TabsTrigger} from '@/components/ui/tabs.tsx';
import {PortfolioMenuEvent, usePortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {usePortfolioNavPath} from '@/components/usePortfolioNavPath.ts';
import {usePortfolioNavToggle} from '@/components/usePortfolioNavToggle.ts';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {IconPlus} from '@tabler/icons-react';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {ask} from '@tauri-apps/plugin-dialog';
import {FC, useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useSearchParams} from 'react-router';

const columnHelper = createColumnHelper<DataTableFeatures, Account>();

type TabKey = 'user' | 'builtin' | 'all';

export const Accounts: FC = () => {
    const {t} = useTranslation();
    const [params, setParams] = useSearchParams();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const view: TabKey = params.get('view') as TabKey ?? 'user';
    const accountsList = usePortfolioNavPath(PortfolioMenuEvent.account_list, {query: {view}});

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor('name', {
            header: t('accounts.columns.name'),
            cell: info => <AccountName account={info.row.original}/>
        }),
        columnHelper.accessor('accountType', {header: t('accounts.columns.type')})
    ]), [t]);

    const showBuiltin = view === 'builtin';
    const filteredAccounts = view === 'all' ?
        accounts :
        accounts.filter(account => account.isBuiltIn === showBuiltin);

    const selected = filteredAccounts.find(account => rowSelection[account.id]);

    const createAccount = usePortfolioNavHandler(PortfolioMenuEvent.account_create, {
        query: {parent: accountsList}
    });

    const loadAccounts = useCallback(() => {
        invoke<Account[]>('read_accounts').then(setAccounts).catch(showError);
    }, []);

    const deleteAccount = useCallback(async () => {
        if (selected == null || selected.isBuiltIn) return;

        if (await ask(t('accounts.delete_confirmation', {accountName: selected.name}), {
            title: t('accounts.delete_title'),
            kind: 'error',
            okLabel: t('common.delete'),
            cancelLabel: t('common.cancel')
        })) {
            try {
                await invoke('delete_account', {id: selected.id});
                setRowSelection({});
                loadAccounts();
            } catch (error) {
                showError(error);
            }
        }
    }, [selected, t, loadAccounts]);

    const editAccount = usePortfolioNavHandler(PortfolioMenuEvent.account_edit, {
        enabled: Boolean(selected),
        params: selected ? [selected.id] : [],
        query: {parent: accountsList}
    });

    const openAccount = usePortfolioNavHandler(PortfolioMenuEvent.account_details, {
        enabled: Boolean(selected),
        params: selected ? [selected.id] : [],
        query: {parent: accountsList}
    });

    useEffect(loadAccounts, [loadAccounts]);
    usePortfolioMenuEvent(PortfolioMenuEvent.account_delete, deleteAccount);
    usePortfolioMenuEvent(PortfolioMenuEvent.account_edit, editAccount);
    usePortfolioNavToggle(PortfolioMenuEvent.account_edit, selected != null);
    usePortfolioNavToggle(PortfolioMenuEvent.account_delete, selected != null && !selected.isBuiltIn);

    return (
        <Tabs value={view} onValueChange={(value) => setParams({view: value}, {replace: true})}>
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
                    columns={columns}
                    data={filteredAccounts}
                    getRowId={account => account.id}
                    rowSelection={rowSelection}
                    onRowSelectionChange={setRowSelection}
                    onRowDoubleClick={openAccount}
                    rowMenu={(account) => (
                        <>
                            <ContextMenuItem onClick={openAccount}>{t('accounts.view_account')}</ContextMenuItem>
                            <ContextMenuItem onClick={editAccount}>{t('accounts.edit_account')}</ContextMenuItem>
                            <ContextMenuSeparator/>
                            <ContextMenuItem variant={'destructive'} disabled={account.isBuiltIn} onClick={deleteAccount}>{t('accounts.delete_account')}</ContextMenuItem>
                        </>
                    )}
                />
            </Layout>
        </Tabs>
    );
};
