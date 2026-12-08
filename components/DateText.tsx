import {FC, PropsWithChildren} from 'react';
import {useTranslation} from 'react-i18next';

const epochDay = 86400000;

export const DateText: FC<PropsWithChildren> = ({children}) => {
    const {t} = useTranslation();
    const date = new Date(children as string);
    const epoch = date.getTime();

    return <>{(Number.isNaN(epoch) || epoch < epochDay) ? '---' : t('common.date', {value: date})}</>;
};
