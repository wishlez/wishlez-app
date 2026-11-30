import {FC, PropsWithChildren} from 'react';
import {useTranslation} from 'react-i18next';

export const AmountText: FC<PropsWithChildren> = ({children}) => {
    const {t} = useTranslation();

    return <>{t('common.amount', {value: children})}</>;
};
