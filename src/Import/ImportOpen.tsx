import {showError} from '@/components/showError.ts';
import {Button} from '@/components/ui/button.tsx';
import {IconFolderOpen} from '@tabler/icons-react';
import Papa from 'papaparse';
import {ChangeEvent, FC, useRef} from 'react';
import {useTranslation} from 'react-i18next';

type ImportOpenProps = {
    onRows: (rows: string[][]) => void;
};

export const ImportOpen: FC<ImportOpenProps> = (props) => {
    const {t} = useTranslation();
    const fileInput = useRef<HTMLInputElement>(null);

    const openFile = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        file.text()
            .then((text) => props.onRows(Papa.parse<string[]>(text, {skipEmptyLines: true}).data))
            .catch(showError);
    };

    return (
        <div className={'grid items-center content-center text-center justify-center min-h-[calc(100vh-12rem)] gap-4'}>
            <p>{t('import.hint')}</p>
            <p className={'text-muted-foreground'}>{t('import.hint_detail')}</p>
            <div className={'flex justify-center'}>
                <Button size={'lg'} onClick={() => fileInput.current?.click()}>
                    <IconFolderOpen stroke={2}/>
                    {t('import.open')}
                </Button>
            </div>
            <input ref={fileInput} type={'file'} accept={'.csv,text/csv'} className={'hidden'} onChange={openFile}/>
        </div>
    );
};
