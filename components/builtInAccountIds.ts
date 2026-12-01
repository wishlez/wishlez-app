import {BuiltinAccountId} from '@/components/types/BuiltinAccountId.ts';

export const BuiltInAccountIds: {
    [key in BuiltinAccountId]: `builtin-${key}`
} = {
    'cash-expenses': 'builtin-cash-expenses',
    'cash-incomes': 'builtin-cash-incomes',
    'opening-balances': 'builtin-opening-balances'
};
