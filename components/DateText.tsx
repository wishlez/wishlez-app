import {FC, PropsWithChildren} from 'react';
import {useTranslation} from 'react-i18next';

export const DateText: FC<PropsWithChildren> = ({children}) => {
    const {t} = useTranslation();
    const date = new Date(children as string);

    return <>{Number.isNaN(date.getTime()) ? '---' : t('common.date', {value: date})}</>;
};
