import {accountTypes, accountTypeSchema} from '@/components/accountTypes.ts';
import {showError, toCode} from '@/components/showError.ts';
import type {AccountType} from '@/components/types/AccountType.ts';
import {Button} from '@/components/ui/button.tsx';
import {Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet} from '@/components/ui/field.tsx';
import {Input} from '@/components/ui/input.tsx';
import {Label} from '@/components/ui/label.tsx';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group.tsx';
import {Separator} from '@/components/ui/separator.tsx';
import {zodResolver} from '@hookform/resolvers/zod';
import {FC} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {useTranslation} from 'react-i18next';
import {z} from 'zod';

const schema = z.object({
    name: z.string().trim().min(1).max(100),
    accountType: accountTypeSchema,
    openingBalance: z.number()
});

type AccountFormValues = z.infer<typeof schema>;
type AccountFormProps = {
    onSubmit: (values: AccountFormValues) => Promise<void>;
    defaultValues?: Partial<AccountFormValues>;
    submitButtonText: string;
    isBuiltIn?: boolean;
};

export const AccountForm: FC<AccountFormProps> = (props) => {
    const {t} = useTranslation();
    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: {errors, isSubmitting}
    } = useForm<AccountFormValues>({
        resolver: zodResolver(schema),
        defaultValues: {name: '', accountType: 'Asset', openingBalance: 0, ...props.defaultValues}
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
            <FieldGroup className={'max-w-md m-auto'}>
                <Field data-invalid={!!errors.name}>
                    <FieldLabel htmlFor="name">{t('accounts.form.name')}</FieldLabel>
                    <Input id="name" autoFocus {...register('name')}/>
                    {errors.name && <FieldError>{t('errors.code', toCode(10))}</FieldError>}
                </Field>

                <FieldSet>
                    <FieldLegend variant={'label'}>{t('accounts.form.account_type')}</FieldLegend>
                    <Controller
                        control={control}
                        name={'accountType'}
                        render={({field}) => (
                            <RadioGroup value={field.value} onValueChange={field.onChange}>
                                {accountTypes.map(label => (
                                    <div key={label} className="flex items-center gap-2 group" data-disabled={props.isBuiltIn}>
                                        <RadioGroupItem id={`accountType-${label}`} disabled={props.isBuiltIn} value={label}/>
                                        <Label htmlFor={`accountType-${label}`}>{t('accounts.form.account_type', {context: label.toLowerCase() as Lowercase<AccountType>})}</Label>
                                    </div>
                                ))}
                            </RadioGroup>
                        )}
                    />
                </FieldSet>

                <Field data-invalid={!!errors.openingBalance}>
                    <FieldLabel htmlFor="openingBalance">{t('accounts.form.opening_balance')}</FieldLabel>
                    <Input
                        id="openingBalance"
                        type="number"
                        step="0.01"
                        disabled={props.isBuiltIn}
                        {...register('openingBalance', {valueAsNumber: true})}
                    />
                    {errors.openingBalance && <FieldError>{t('errors.code', toCode(9))}</FieldError>}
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
