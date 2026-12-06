import {Layout} from '@/components/Layout.tsx';
import type {CreateOrUpdateTagRequest} from '@/components/types/CreateOrUpdateTagRequest.ts';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TagForm} from '@/src/Tags/TagForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router';

export const TagCreate: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const parent = PortfolioMenuEvent.tag_list;
    const navParent = useNavParent(parent);

    return (
        <Layout parent={parent} title={t('tags.create_tag')}>
            <TagForm
                onSubmit={async (values) => {
                    const request: CreateOrUpdateTagRequest = {...values};
                    await invoke('create_tag', {request});
                    navigate(navParent);
                }}
                submitButtonText={t('tags.create_tag')}
            />
        </Layout>
    );
};
