import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavPath, UsePortfolioNavPathOptions} from '@/components/usePortfolioNavPath.ts';
import {useCallback} from 'react';
import {useNavigate} from 'react-router';

type UsePortfolioNavHandler = (id: keyof typeof PortfolioMenuEvent, options?: { enabled?: boolean } & UsePortfolioNavPathOptions) => () => void;

export const usePortfolioNavHandler: UsePortfolioNavHandler = (id, {
    enabled = true,
    ...pathParams
} = {}) => {
    const navigate = useNavigate();
    const path = usePortfolioNavPath(id, pathParams);

    return useCallback(() => {
        if (!enabled) return;

        navigate(path);
    }, [navigate, path, enabled]);
};
