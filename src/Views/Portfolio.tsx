import {Toaster} from '@/components/ui/toast.tsx';
import {PortfolioMenuEvent} from '@/components/usePortfolioMenuEvent.ts';
import {usePortfolioNav} from '@/components/usePortfolioNav.ts';
import {Account} from '@/src/Accounts/Account.tsx';
import {AccountCreate} from '@/src/Accounts/AccountCreate.tsx';
import {AccountEdit} from '@/src/Accounts/AccountEdit.tsx';
import {Accounts} from '@/src/Accounts/Accounts.tsx';
import {ImportTransactions} from '@/src/Import/ImportTransactions.tsx';
import {Overview} from '@/src/Portfolio/Overview.tsx';
import {TagCreate} from '@/src/Tags/TagCreate.tsx';
import {TagEdit} from '@/src/Tags/TagEdit.tsx';
import {Tags} from '@/src/Tags/Tags.tsx';
import {TransactionCreate} from '@/src/Transactions/TransactionCreate.tsx';
import {TransactionEdit} from '@/src/Transactions/TransactionEdit.tsx';
import {TransactionEntryEdit} from '@/src/Transactions/TransactionEntryEdit.tsx';
import {TransactionReconcile} from '@/src/Transactions/TransactionReconcile.tsx';
import {Transactions} from '@/src/Transactions/Transactions.tsx';
import {FC} from 'react';
import {Route, Routes} from 'react-router';
import '@/src/app.css';

export const Portfolio: FC = () => {
    usePortfolioNav();

    return (
        <>
            <Routes>
                <Route path={'/'} element={<Overview/>}/>
                <Route path={`/${PortfolioMenuEvent.account_list}`} element={<Accounts/>}/>
                <Route path={`/${PortfolioMenuEvent.account_details}/:id`} element={<Account/>}/>
                <Route path={`/${PortfolioMenuEvent.account_create}`} element={<AccountCreate/>}/>
                <Route path={`/${PortfolioMenuEvent.account_edit}/:id`} element={<AccountEdit/>}/>
                {/**/}
                <Route path={`/${PortfolioMenuEvent.tag_list}`} element={<Tags/>}/>
                <Route path={`/${PortfolioMenuEvent.tag_create}`} element={<TagCreate/>}/>
                <Route path={`/${PortfolioMenuEvent.tag_edit}/:name`} element={<TagEdit/>}/>
                {/**/}
                <Route path={`/${PortfolioMenuEvent.transaction_list}`} element={<Transactions/>}/>
                <Route path={`/${PortfolioMenuEvent.transaction_create}`} element={<TransactionCreate/>}/>
                <Route path={`/${PortfolioMenuEvent.transaction_reconcile}`} element={<TransactionReconcile/>}/>
                <Route path={`/${PortfolioMenuEvent.file_import_transactions}`} element={<ImportTransactions/>}/>
                <Route path={`/${PortfolioMenuEvent.transaction_entry_edit}/:id`} element={<TransactionEntryEdit/>}/>
                <Route path={`/${PortfolioMenuEvent.transaction_edit}/:id`} element={<TransactionEdit/>}/>
            </Routes>
            <Toaster/>
        </>
    );
};
