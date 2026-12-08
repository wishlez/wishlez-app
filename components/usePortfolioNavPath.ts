import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';

export type UsePortfolioNavPathOptions = {
    params?: string[];
    query?: ConstructorParameters<typeof URLSearchParams>[0];
};

type UsePortfolioNavPath = (id: keyof typeof PortfolioMenuEvent, options?: UsePortfolioNavPathOptions) => string;

export const usePortfolioNavPath: UsePortfolioNavPath = (id, {
    params = [],
    query = undefined
} = {}): string => {
    const paramString = params.map(param => `/${encodeURIComponent(param)}`).join('');
    const queryString = query ? '?' + new URLSearchParams(query).toString() : '';

    return `/${id}${paramString}${queryString}`;
};
