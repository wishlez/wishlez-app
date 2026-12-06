import {MenuId} from '@/components/types/MenuId.ts';
import {useSearchParams} from 'react-router';

export const useNavParent = (parent?: MenuId) => {
    const [params] = useSearchParams();

    return (params.get('parent') ?? parent ?? '').replace(/^\/*/, '/');
};
