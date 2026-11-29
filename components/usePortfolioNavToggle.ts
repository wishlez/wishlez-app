import {invoke} from '@tauri-apps/api/core';
import {useEffect} from 'react';
import type {MenuId} from './types/MenuId';

const setEnabled = (id: MenuId, enabled: boolean) => {
    invoke('set_portfolio_menu_enabled', {id, enabled}).catch(console.error);
};

export const usePortfolioNavToggle = (id: MenuId, enabled: boolean) => {
    useEffect(() => {
        setEnabled(id, enabled);

        return () => {
            setEnabled(id, false);
        };
    }, [id, enabled]);
};
