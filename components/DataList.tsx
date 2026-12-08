import {FC, ReactNode} from 'react';

type DataListProps = {
    details: Record<string, ReactNode>;
}

export const DataList: FC<DataListProps> = (props) => {
    const details = Object.entries(props.details).map(([label, value]) => ({label, value}));

    return (
        <dl className={'flex flex-wrap gap-2'}>
            {details.map((item) => (
                <div key={item.label} className={'flex whitespace-nowrap border rounded-full'}>
                    <dt className={'text-muted-foreground px-4 py-2 border-e'}>{item.label}</dt>
                    <dd className={'text-foreground px-4 py-2'}>{item.value}</dd>
                </div>
            ))}
        </dl>
    );
};
