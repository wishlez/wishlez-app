import {MenuId} from '@/components/types/MenuId.ts';
import {TauriEventHandler, useTauriEvent} from '@/components/useTauriEvent.ts';
import {useCallback} from 'react';

export const MenuEventPrefix = 'menu:';

type FrontendMenuId = 'transaction_entry_edit' | 'account_details';

export const PortfolioMenuEvent: {
    [key in MenuId | FrontendMenuId]: key
} = {
    file_create: 'file_create',
    file_open: 'file_open',
    //
    account_list: 'account_list',
    account_create: 'account_create',
    account_edit: 'account_edit',
    account_delete: 'account_delete',
    //
    tag_list: 'tag_list',
    tag_create: 'tag_create',
    tag_edit: 'tag_edit',
    tag_delete: 'tag_delete',
    //
    transaction_list: 'transaction_list',
    transaction_create: 'transaction_create',
    transaction_edit: 'transaction_edit',
    transaction_delete: 'transaction_delete',
    transaction_quick_reconcile: 'transaction_quick_reconcile',
    transaction_reconcile: 'transaction_reconcile',
    file_import_transactions: 'file_import_transactions',
    //
    open_file_launcher: 'open_file_launcher',
    open_about: 'open_about',
    //
    account_details: 'account_details',
    transaction_entry_edit: 'transaction_entry_edit',
};

export const usePortfolioMenuEvent = <T>(id: MenuId, handler: TauriEventHandler<T>): void => {
    const handleMenuEvent: TauriEventHandler<T> = useCallback(async (name, payload) => {
        if (name.startsWith(MenuEventPrefix)) {
            const menuId = name.substring(MenuEventPrefix.length);

            if (menuId === id) {
                await handler(menuId, payload);
            }
        }
    }, [id, handler]);

    return useTauriEvent(`${MenuEventPrefix}${id}`, handleMenuEvent);
};
