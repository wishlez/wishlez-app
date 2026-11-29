import {MenuId} from '@/components/types/MenuId.ts';
import {useCallback} from 'react';
import {useNavigate} from 'react-router';

export const usePortfolioNavHandler = (id: MenuId, {
    enabled = true,
    params = [],
    query = undefined
}: {
    enabled?: boolean;
    params?: string[];
    query?: ConstructorParameters<typeof URLSearchParams>[0];
} = {}) => {
    const navigate = useNavigate();

    const paramString = params.map(param => `/${encodeURIComponent(param)}`).join('');
    const queryString = query ? '?' + new URLSearchParams(query).toString() : '';
    const path = `/${id}${paramString}${queryString}`;

    return useCallback(() => {
        if (!enabled) return;

        navigate(path);
    }, [navigate, path, enabled]);
};
