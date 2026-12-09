import {showError, toCode} from '@/components/showError.ts';
import {Button} from '@/components/ui/button.tsx';
import {Field, FieldError, FieldGroup, FieldLabel} from '@/components/ui/field.tsx';
import {Input} from '@/components/ui/input.tsx';
import {Separator} from '@/components/ui/separator.tsx';
import {zodResolver} from '@hookform/resolvers/zod';
import {FC} from 'react';
import {useForm} from 'react-hook-form';
import {useTranslation} from 'react-i18next';
import {z} from 'zod';

const schema = z.object({
    name: z.string().trim().min(1).max(100)
});

type TagFormValues = z.infer<typeof schema>;
type TagFormProps = {
    onSubmit: (values: TagFormValues) => Promise<void>;
    defaultValues?: Partial<TagFormValues>;
    submitButtonText: string;
};

export const TagForm: FC<TagFormProps> = (props) => {
    const {t} = useTranslation();
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting}
    } = useForm<TagFormValues>({
        resolver: zodResolver(schema),
        defaultValues: {name: '', ...props.defaultValues}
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
                    <FieldLabel htmlFor="name">{t('tags.form.name')}</FieldLabel>
                    <Input id="name" autoFocus {...register('name')}/>
                    {errors.name && <FieldError>{t('errors.code', toCode(11))}</FieldError>}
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
