import {Button} from '@/components/ui/button.tsx';
import {Calendar} from '@/components/ui/calendar.tsx';
import {Popover, PopoverContent, PopoverTrigger} from '@/components/ui/popover.tsx';
import {format, parse} from 'date-fns';
import {FC, useState} from 'react';

const ISO_DATE = 'yyyy-MM-dd';

type DateInputProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    className?: string;
};

export const DateInput: FC<DateInputProps> = (props) => {
    const [open, setOpen] = useState(false);
    const selected = props.value === '' ? undefined : parse(props.value, ISO_DATE, new Date());

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                render={
                    <Button
                        type={'button'}
                        variant={'outline'}
                        className={`justify-start font-normal ${selected ? '' : 'text-muted-foreground'} ${props.className ?? ''}`}
                    />
                }
            >
                {selected ? format(selected, ISO_DATE) : props.placeholder}
            </PopoverTrigger>
            <PopoverContent className={'w-auto p-0'} align={'start'}>
                <Calendar
                    mode={'single'}
                    selected={selected}
                    defaultMonth={selected}
                    onSelect={(next) => {
                        props.onChange(next ? format(next, ISO_DATE) : '');
                        setOpen(false);
                    }}
                />
            </PopoverContent>
        </Popover>
    );
};
