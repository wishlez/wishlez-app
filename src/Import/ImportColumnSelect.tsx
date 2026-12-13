import {Field, FieldError, FieldLabel} from '@/components/ui/field.tsx';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select.tsx';
import {FC} from 'react';

type ImportColumnSelectProps = {
    label: string;
    placeholder: string;
    error: string;
    headers: string[];
    value: string;
    onChange: (value: string) => void;
};

export const ImportColumnSelect: FC<ImportColumnSelectProps> = (props) => (
    <Field className={'contents'} data-invalid={!!props.error}>
        <FieldLabel>{props.label}</FieldLabel>
        <Select
            items={props.headers.map((header, index) => ({value: String(index), label: header}))}
            value={props.value || null}
            onValueChange={(next) => next && props.onChange(next)}
        >
            <SelectTrigger className={'w-full'}>
                <SelectValue placeholder={props.placeholder}/>
            </SelectTrigger>
            <SelectContent>
                {props.headers.map((header, index) => (
                    <SelectItem key={index} value={String(index)}>{header}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        {props.error && <FieldError>{props.error}</FieldError>}
    </Field>
);
