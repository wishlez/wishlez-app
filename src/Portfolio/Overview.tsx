import {Layout} from '@/components/Layout.tsx';
import {Button} from '@/components/ui/button.tsx';
import {NavigationMenu, NavigationMenuItem, NavigationMenuList} from '@/components/ui/navigation-menu.tsx';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNavHandler} from '@/components/usePortfolioNavHandler.ts';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';

export const Overview: FC = () => {
    const {t} = useTranslation();
    const goToAccounts = usePortfolioNavHandler(PortfolioMenuEvent.account_list);
    const goToTransactions = usePortfolioNavHandler(PortfolioMenuEvent.transaction_list);
    const goToTags = usePortfolioNavHandler(PortfolioMenuEvent.tag_list);

    return (
        <Layout
            title={t('portfolio.overview')}
            actions={(
                <NavigationMenu>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <Button
                                type={'button'}
                                variant={'link'}
                                onClick={goToTransactions}
                            >
                                {t('portfolio.transactions')}
                            </Button>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Button
                                type={'button'}
                                variant={'link'}
                                onClick={goToAccounts}
                            >
                                {t('portfolio.accounts')}
                            </Button>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <Button
                                type={'button'}
                                variant={'link'}
                                onClick={goToTags}
                            >
                                {t('portfolio.tags')}
                            </Button>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            )}
        />
    );
}
