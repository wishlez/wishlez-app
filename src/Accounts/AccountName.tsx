import type {Account} from '@/components/types/Account.ts';
import {IconLock} from '@tabler/icons-react';
import {FC} from 'react';

type AccountNameProps = { account: Account | null | undefined };

export const AccountName: FC<AccountNameProps> = ({account}) => account ? (
    <span className="flex items-center gap-1.5">
        {account.name}
        {account.isBuiltIn && <IconLock size={14} className="text-muted-foreground"/>}
    </span>
) : '---';
