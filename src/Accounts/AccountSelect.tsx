import {Account} from '@/components/types/Account.ts';
import {Field, FieldError, FieldLabel} from '@/components/ui/field.tsx';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select.tsx';
import {AccountName} from '@/src/Accounts/AccountName.tsx';
import {FC} from 'react';

type AccountSelectProps = {
    error: string;
    label: string;
    placeholder: string;
    accounts: Account[];
    value: string | null;
    onChange: (value: string) => void;
    className?: string;
}

export const AccountSelect: FC<AccountSelectProps> = (props) => (
    <Field data-invalid={!!props.error} className={props.className}>
        <FieldLabel>{props.label}</FieldLabel>
        <Select
            items={props.accounts.map((account) => ({value: account.id, label: account.name}))}
            value={props.value}
            onValueChange={(next) => next && props.onChange(next)}
        >
            <SelectTrigger className={'w-full'}>
                <SelectValue placeholder={props.placeholder}/>
            </SelectTrigger>
            <SelectContent>
                {props.accounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                        <AccountName account={account}/>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
        {props.error && <FieldError>{props.error}</FieldError>}
    </Field>
);
