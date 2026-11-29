import type {Account} from '@/components/types/Account.ts';
import {IconLock} from '@tabler/icons-react';
import {FC} from 'react';

export const AccountName: FC<{account: Account}> = ({account}) => (
    <span className="flex items-center gap-1.5">
        {account.name}
        {account.isBuiltIn && <IconLock size={14} className="text-muted-foreground"/>}
    </span>
);
