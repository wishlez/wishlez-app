import {getVersion} from '@tauri-apps/api/app';
import {getCurrentWindow} from '@tauri-apps/api/window';
import {FC, useEffect, useState} from 'react';

export const About: FC = () => {
    const [version, setVersion] = useState('');

    useEffect(() => {
        void getVersion().then(setVersion);
    }, []);

    useEffect(() => {
        const listener = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                void getCurrentWindow().close();
            }
        };

        window.addEventListener('keyup', listener);

        return () => window.removeEventListener('keyup', listener);
    }, []);

    return (
        <div className={'grid items-center content-center text-center justify-center min-h-[calc(100vh-2rem)] gap-4'}>
            <img src={'/logo.png'} alt={'Wishlez Logo'} className={'w-32 h-32 mx-auto'}/>
            <div>{version}</div>
        </div>
    );
};
