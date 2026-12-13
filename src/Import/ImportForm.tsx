import {showError, toCode} from '@/components/showError.ts';
import type {Account} from '@/components/types/Account.ts';
import type {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import {Button} from '@/components/ui/button.tsx';
import {Field, FieldError, FieldLabel} from '@/components/ui/field.tsx';
import {Input} from '@/components/ui/input.tsx';
import {toast} from '@/components/ui/toast.tsx';
import {AccountSelect} from '@/src/Accounts/AccountSelect.tsx';
import {ImportColumnSelect} from '@/src/Import/ImportColumnSelect.tsx';
import {ImportPreview, ImportPreviewRow} from '@/src/Import/ImportPreview.tsx';
import {zodResolver} from '@hookform/resolvers/zod';
import {parse} from 'date-fns';
import {FC, useMemo} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {useTranslation} from 'react-i18next';
import {z} from 'zod';

const FormSchema = z.object({
    descriptionColumn: z.string().min(1),
    dateColumn: z.string().min(1),
    dateFormat: z.string().trim().min(1),
    amountColumn: z.string().min(1),
    accountId: z.string().min(1)
});

const RowSchema = z.object({
    description: z.string().trim().min(1),
    date: z.date(),
    amount: z.number()
});

const rowErrorCodes: Record<string, number> = {description: 12, date: 13, amount: 19};

type FormValues = z.infer<typeof FormSchema>;

type ImportFormProps = {
    rows: string[][];
    accounts: Account[];
    onSubmit: (requests: CreateOrUpdateTransactionRequest[]) => Promise<void>;
    onCancel: () => void;
};

export const ImportForm: FC<ImportFormProps> = (props) => {
    const {t} = useTranslation();
    const {
        register,
        handleSubmit,
        control,
        watch,
        formState: {errors, isSubmitting}
    } = useForm<FormValues>({
        resolver: zodResolver(FormSchema),
        defaultValues: {descriptionColumn: '', dateColumn: '', dateFormat: 'MM/dd/yyyy', amountColumn: '', accountId: ''}
    });
    const values = watch();

    const headers = props.rows[0] ?? [];

    const preview = useMemo<ImportPreviewRow[]>(() => props.rows.slice(1).map((row, index) => {
        const description = values.descriptionColumn ? row[Number(values.descriptionColumn)] : null;
        const dateText = values.dateColumn ? row[Number(values.dateColumn)] : undefined;
        const date = dateText ? parse(dateText, values.dateFormat ?? '', new Date()) : null;
        const amount = values.amountColumn ? Number.parseFloat(row[Number(values.amountColumn)]) : null;

        return {
            id: String(index),
            description,
            date: date != null && !Number.isNaN(date.getTime()) ? date : null,
            amount: amount != null && !Number.isNaN(amount) ? amount : null
        };
    }), [props.rows, values.descriptionColumn, values.dateColumn, values.dateFormat, values.amountColumn]);

    const onSubmit = handleSubmit(async (submitted) => {
        const requests: CreateOrUpdateTransactionRequest[] = [];

        for (const row of preview) {
            const result = RowSchema.safeParse(row);

            if (!result.success) {
                const field = String(result.error.issues[0].path[0]);
                toast.add({
                    title: t('import.row_error', {row: Number(row.id) + 2, message: t('errors.code', toCode(rowErrorCodes[field]))}),
                    type: 'error'
                });
                return;
            }

            requests.push({
                id: null,
                description: result.data.description,
                amount: Math.round(result.data.amount * 100),
                date: result.data.date.toISOString(),
                accountId: submitted.accountId,
                journalId: null,
                approvedTags: []
            });
        }

        try {
            await props.onSubmit(requests);
        } catch (error) {
            showError(error);
        }
    });

    return (
        <div className={'grid gap-4'}>
            <form onSubmit={onSubmit} className={'grid gap-4'}>
                <div className={'grid grid-cols-[auto_minmax(0,20rem)] items-center gap-x-4 gap-y-3 justify-start [&_[role=alert]]:col-start-2'}>
                    <Controller
                        control={control}
                        name={'descriptionColumn'}
                        render={({field}) => (
                            <ImportColumnSelect
                                label={t('import.description_column')}
                                placeholder={t('import.column_placeholder')}
                                error={errors.descriptionColumn ? t('errors.code', toCode(18)) : ''}
                                headers={headers}
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name={'dateColumn'}
                        render={({field}) => (
                            <ImportColumnSelect
                                label={t('import.date_column')}
                                placeholder={t('import.column_placeholder')}
                                error={errors.dateColumn ? t('errors.code', toCode(18)) : ''}
                                headers={headers}
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />
                    <Field className={'contents'} data-invalid={!!errors.dateFormat}>
                        <FieldLabel htmlFor={'dateFormat'}>{t('import.date_format')}</FieldLabel>
                        <Input id={'dateFormat'} {...register('dateFormat')}/>
                        {errors.dateFormat && <FieldError>{t('errors.code', toCode(13))}</FieldError>}
                    </Field>
                    <Controller
                        control={control}
                        name={'amountColumn'}
                        render={({field}) => (
                            <ImportColumnSelect
                                label={t('import.amount_column')}
                                placeholder={t('import.column_placeholder')}
                                error={errors.amountColumn ? t('errors.code', toCode(18)) : ''}
                                headers={headers}
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name={'accountId'}
                        render={({field}) => (
                            <AccountSelect
                                className={'contents'}
                                error={errors.accountId ? t('errors.code', toCode(15)) : ''}
                                label={t('import.target_account')}
                                placeholder={t('transactions.form.account_placeholder')}
                                accounts={props.accounts.filter((account) => !account.isBuiltIn)}
                                value={field.value || null}
                                onChange={field.onChange}
                            />
                        )}
                    />
                </div>

                <Field orientation={'horizontal'} className={'justify-between'}>
                    <Button type={'button'} disabled={isSubmitting} variant={'secondary'} onClick={props.onCancel}>{t('common.cancel')}</Button>
                    <Button type={'submit'} disabled={isSubmitting}>{t('import.button')}</Button>
                </Field>
            </form>
            <ImportPreview rows={preview}/>
        </div>
    );
};
