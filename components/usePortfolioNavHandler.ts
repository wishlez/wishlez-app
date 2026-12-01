import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {useCallback} from 'react';
import {useNavigate} from 'react-router';

type UsePortfolioNavHandler = (id: keyof typeof PortfolioMenuEvent, options?: {
    enabled?: boolean;
    params?: string[];
    query?: ConstructorParameters<typeof URLSearchParams>[0];
}) => () => void;

export const usePortfolioNavHandler: UsePortfolioNavHandler = (id, {
    enabled = true,
    params = [],
    query = undefined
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
