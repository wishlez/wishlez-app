import {showError, toCode} from '@/components/showError.ts';
import type {CreateOrUpdateTransactionRequest} from '@/components/types/CreateOrUpdateTransactionRequest.ts';
import {Button} from '@/components/ui/button.tsx';
import {Field, FieldError, FieldGroup, FieldLabel} from '@/components/ui/field.tsx';
import {Input} from '@/components/ui/input.tsx';
import {TransactionsTableInput, TransactionsTableInputProps} from '@/src/Transactions/TransactionsTableInput.tsx';
import {zodResolver} from '@hookform/resolvers/zod';
import {FC} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {useTranslation} from 'react-i18next';
import {z} from 'zod';

const schema = z.object({
    description: z.string().trim().min(1).max(100),
    transactions: z.array(z.custom<CreateOrUpdateTransactionRequest>())
        .min(1)
        .refine((rows) => rows.reduce((sum, row) => sum + row.amount, 0) === 0)
});

export type TransactionDetailedFormValues = z.infer<typeof schema>;

type TransactionDetailedFormProps = {
    onSubmit: (values: TransactionDetailedFormValues) => Promise<void>;
    defaultValues?: Partial<TransactionDetailedFormValues>;
    submitButtonText: string;
    onSavedRowDelete?: TransactionsTableInputProps['onSavedRowDelete'];
};

export const TransactionDetailedForm: FC<TransactionDetailedFormProps> = (props) => {
    const {t} = useTranslation();

    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: {errors, isSubmitting}
    } = useForm<TransactionDetailedFormValues>({
        resolver: zodResolver(schema),
        defaultValues: {description: '', transactions: [], ...props.defaultValues}
    });

    const onSubmit = handleSubmit(async (values) => {
        try {
            await props.onSubmit(values);
        } catch (error) {
            showError(error);
        }
    });

    return (
        <form onSubmit={onSubmit}>
            <FieldGroup className={'max-w-xl m-auto'}>
                <Field data-invalid={!!errors.description}>
                    <FieldLabel htmlFor="description">{t('transactions.form.description')}</FieldLabel>
                    <Input id="description" autoFocus {...register('description')}/>
                    {errors.description && <FieldError>{t('errors.code', toCode(12))}</FieldError>}
                </Field>

                <Field data-invalid={!!errors.transactions}>
                    <Controller
                        control={control}
                        name={'transactions'}
                        render={({field}) => (
                            <>
                                <TransactionsTableInput
                                    value={field.value}
                                    onChange={field.onChange}
                                    onSavedRowDelete={props.onSavedRowDelete}
                                />
                                {errors.transactions && (
                                    <FieldError>{t('errors.code', toCode(field.value.length === 0 ? 16 : 17))}</FieldError>
                                )}
                            </>
                        )}
                    />
                </Field>

                <Field orientation={'horizontal'} className={'justify-between'}>
                    <Button type="button" variant={'secondary'} disabled={isSubmitting} onClick={() => reset()}>
                        {t('common.reset')}
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>{props.submitButtonText}</Button>
                </Field>
            </FieldGroup>
        </form>
    );
};
