import {DataTable, DataTableFeatures} from '@/components/DataTable.tsx';
import {Layout} from '@/components/Layout.tsx';
import {showError} from '@/components/showError.ts';
import type {Tag} from '@/components/types/Tag.ts';
import {Button} from '@/components/ui/button.tsx';
import {ContextMenuItem} from '@/components/ui/context-menu.tsx';
import {PortfolioMenuEvent, usePortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {usePortfolioNavToggle} from '@/components/usePortfolioNavToggle.ts';
import {IconPlus} from '@tabler/icons-react';
import {createColumnHelper, RowSelectionState} from '@tanstack/react-table';
import {invoke} from '@tauri-apps/api/core';
import {ask} from '@tauri-apps/plugin-dialog';
import {FC, useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';

const columnHelper = createColumnHelper<DataTableFeatures, Tag>();

export const Tags: FC = () => {
    const {t} = useTranslation();
    const [tags, setTags] = useState<Tag[]>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

    const columns = useMemo(() => columnHelper.columns([
        columnHelper.accessor('name', {header: t('tags.columns.name')}),
        columnHelper.accessor(tag => tag.transactions?.length, {
            id: 'transactions',
            header: t('tags.columns.transactions')
        })
    ]), [t]);

    const selected = tags.find(tag => rowSelection[tag.name]);

    const createTag = usePortfolioNavHandler(PortfolioMenuEvent.tag_create);

    const loadTags = useCallback(() => {
        invoke<Tag[]>('read_tags').then(setTags).catch(showError);
    }, []);

    const deleteTag = useCallback(async () => {
        if (selected == null) return;

        if (await ask(t('tags.delete_confirmation', {tagName: selected.name, count: selected.transactions?.length}), {
            title: t('tags.delete_title'),
            kind: 'error',
            okLabel: t('common.delete'),
            cancelLabel: t('common.cancel')
        })) {
            try {
                await invoke('delete_tag', {name: selected.name});
                setRowSelection({});
                loadTags();
            } catch (error) {
                showError(error);
            }
        }
    }, [selected, t, loadTags]);

    const editTag = usePortfolioNavHandler(PortfolioMenuEvent.tag_edit, {
        enabled: Boolean(selected),
        params: selected ? [selected.name] : []
    });

    useEffect(loadTags, [loadTags]);
    usePortfolioMenuEvent(PortfolioMenuEvent.tag_delete, deleteTag);
    usePortfolioMenuEvent(PortfolioMenuEvent.tag_edit, editTag);
    usePortfolioNavToggle(PortfolioMenuEvent.tag_edit, selected != null);
    usePortfolioNavToggle(PortfolioMenuEvent.tag_delete, selected != null);

    return (
        <Layout
            title={t('tags.list_title')}
            actions={
                <Button variant={'link'} onClick={createTag}>
                    <IconPlus stroke={2}/>
                    {t('tags.create_tag')}
                </Button>
            }
        >
            <DataTable
                columns={columns}
                data={tags}
                getRowId={tag => tag.name}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
                onRowDoubleClick={editTag}
                rowMenu={() => (
                    <>
                        <ContextMenuItem onClick={editTag}>{t('tags.edit_tag')}</ContextMenuItem>
                        <ContextMenuItem variant={'destructive'} onClick={deleteTag}>{t('tags.delete_tag')}</ContextMenuItem>
                    </>
                )}
            />
        </Layout>
    );
};
