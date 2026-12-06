import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {CreateOrUpdateTagRequest} from '@/components/types/CreateOrUpdateTagRequest.ts';
import type {Tag} from '@/components/types/Tag.ts';
import {useNavParent} from '@/components/useNavParent.ts';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {TagForm} from '@/src/Tags/TagForm.tsx';
import {invoke} from '@tauri-apps/api/core';
import {FC, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router';

export const TagEdit: FC = () => {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {name} = useParams();
    const [tag, setTag] = useState<Tag | null>(null);
    const parent = PortfolioMenuEvent.tag_list;
    const navParent = useNavParent(parent);

    useEffect(() => {
        invoke<Tag>('read_tag', {name})
            .then(setTag)
            .catch(showError);
    }, [name]);

    return (
        <Layout parent={parent} title={t('tags.edit_title', {tagName: tag?.name})}>
            {tag && (
                <TagForm
                    key={tag.name}
                    defaultValues={{name: tag.name}}
                    onSubmit={async (values) => {
                        const request: CreateOrUpdateTagRequest = {...values};
                        await invoke('update_tag', {name: tag.name, request});
                        navigate(navParent);
                    }}
                    submitButtonText={t('tags.update_tag')}
                />
            )}
        </Layout>
    );
};
