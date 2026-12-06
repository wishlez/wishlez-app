import {cn} from 'cn';
import {FC, ReactNode} from 'react';

type DataListProps = {
    details: Record<string, ReactNode>;
}

export const DataList: FC<DataListProps> = (props) => {
    const details = Object.entries(props.details).map(([label, value]) => ({label, value}));

    return (
        <dl className={cn(
            'grid gap-2 grid-cols-2',
            'divide-y divide-border',
            'w-fit',
            'border rounded-md',
            'px-4 py-2'
        )}>
            {details.map((item) => (
                <div key={item.label} className={'grid col-span-2 grid-cols-subgrid py-2'}>
                    <dt className="text-muted-foreground">{item.label}</dt>
                    <dd className="text-foreground">{item.value}</dd>
                </div>
            ))}
        </dl>
    );
};
