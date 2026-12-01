import {showError, toCode} from '@/components/showError.ts';
import {Account} from '@/components/types/Account.ts';
import {Button} from '@/components/ui/button.tsx';
import {Calendar} from '@/components/ui/calendar.tsx';
import {Field, FieldError, FieldGroup, FieldLabel} from '@/components/ui/field.tsx';
import {Input} from '@/components/ui/input.tsx';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select.tsx';
import {Separator} from '@/components/ui/separator.tsx';
import {ToggleGroup, ToggleGroupItem} from '@/components/ui/toggle-group.tsx';
import {zodResolver} from '@hookform/resolvers/zod';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useState} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {useTranslation} from 'react-i18next';
import {z} from 'zod';

const schema = z.object({
    description: z.string().trim().min(1).max(100),
    accountId: z.string().min(1),
    date: z.date(),
    amount: z.number().positive(),
    type: z.enum(['credit', 'debit'])
});

type FormValues = z.infer<typeof schema>;
type TransactionFormProps = {
    onSubmit: (values: FormValues) => Promise<void>;
    defaultValues?: FormValues;
    submitButtonText: string;
};

export const TransactionForm: FC<TransactionFormProps> = (props) => {
    const {t} = useTranslation();
    const [accounts, setAccounts] = useState<Account[]>([]);

    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: {errors, isSubmitting}
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: props.defaultValues ?? {
            description: '',
            accountId: '',
            date: new Date(),
            amount: 0,
            type: 'debit'
        }
    });

    useEffect(() => {
        invoke<Account[]>('read_accounts').then(setAccounts).catch(showError);
    }, []);

    const onSubmit = handleSubmit(async (values) => {
        try {
            await props.onSubmit(values);
        } catch (e) {
            showError(e);
        }
    });

    return (
        <form onSubmit={onSubmit}>
            <FieldGroup className={'max-w-md m-auto'}>
                <Field data-invalid={!!errors.description}>
                    <FieldLabel htmlFor="description">{t('transactions.form.description')}</FieldLabel>
                    <Input id="description" autoFocus {...register('description')}/>
                    {errors.description && <FieldError>{t('errors.code', toCode(12))}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.accountId}>
                    <FieldLabel>{t('transactions.form.account')}</FieldLabel>
                    <Controller
                        control={control}
                        name={'accountId'}
                        render={({field}) => (
                            <Select
                                items={accounts.map((a) => ({value: a.id, label: a.name}))}
                                value={field.value}
                                onValueChange={(next) => next && field.onChange(next)}
                            >
                                <SelectTrigger className={'w-full'}>
                                    <SelectValue placeholder={t('transactions.form.account_placeholder')}/>
                                </SelectTrigger>
                                <SelectContent>
                                    {accounts.map((a) => (
                                        <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                    {errors.accountId && <FieldError>{t('errors.code', toCode(15))}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.date}>
                    <FieldLabel>{t('transactions.form.date')}</FieldLabel>
                    <Controller
                        control={control}
                        name={'date'}
                        render={({field}) => (
                            <div>
                                <Calendar
                                    mode={'single'}
                                    selected={field.value}
                                    onSelect={(next) => next && field.onChange(next)}
                                    defaultMonth={field.value}
                                    className={'rounded-md border'}
                                />
                            </div>
                        )}
                    />
                    {errors.date && <FieldError>{t('errors.code', toCode(13))}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.amount}>
                    <FieldLabel htmlFor="amount">{t('transactions.form.amount')}</FieldLabel>
                    <Input id="amount" type="number" step="0.01" {...register('amount', {valueAsNumber: true})}/>
                    {errors.amount && <FieldError>{t('errors.code', toCode(14))}</FieldError>}
                </Field>

                <Field>
                    <FieldLabel>{t('transactions.form.type')}</FieldLabel>
                    <Controller
                        control={control}
                        name={'type'}
                        render={({field}) => (
                            <ToggleGroup
                                variant={'outline'}
                                value={[field.value]}
                                onValueChange={([next]) => next && field.onChange(next)}
                            >
                                <ToggleGroupItem value={'credit'}>{t('transactions.form.credit')}</ToggleGroupItem>
                                <ToggleGroupItem value={'debit'}>{t('transactions.form.debit')}</ToggleGroupItem>
                            </ToggleGroup>
                        )}
                    />
                </Field>

                <Separator/>

                <Field orientation={'horizontal'} className={'justify-between'}>
                    <Button type="button" disabled={isSubmitting} variant={'secondary'} onClick={() => reset()}>{t('common.reset')}</Button>
                    <Button type="submit" disabled={isSubmitting}>{props.submitButtonText}</Button>
                </Field>
            </FieldGroup>
        </form>
    );
};
