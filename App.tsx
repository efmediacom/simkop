import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { StorePOS, StoreInventory, StoreCashFlow } from './components/Store';
import { StoreReports, StoreAccounting } from './components/StoreReports';
import { BalanceSheet, ProfitLoss, CashFlow, FinancialSummarySAKEP } from './components/FinancialReports';
import { FinancialSettings } from './components/FinancialSettings';
import { SHUManagement } from './components/SHUManagement';
import { VoluntarySavingsManagement } from './components/VoluntarySavingsManagement';
import { Members } from './components/Members';
import { SavingsTransaction } from './components/SavingsTransaction';
import { SavingsReport } from './components/SavingsReport';
import { Withdrawal } from './components/Withdrawal';
import { CoopCashFlow } from './components/CoopCashFlow';
import { SettingsApp } from './components/SettingsApp';
import { ViewState } from './types';
import { GlobalProvider } from './contexts/GlobalContext';

const Placeholder = ({ title }: { title: string }) => (
    <div className="flex flex-col items-center justify-center h-96 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p>Fitur ini akan segera tersedia.</p>
    </div>
);

const AppContent: React.FC = () => {
    const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const renderContent = () => {
        switch (currentView) {
            case ViewState.DASHBOARD: return <Dashboard />;
            case ViewState.MEMBERS: return <Members />;
            case ViewState.SAVINGS_TRANS: return <SavingsTransaction />;
            case ViewState.SAVINGS_REPORT: return <SavingsReport />;
            case ViewState.WITHDRAWAL: return <Withdrawal />;
            case ViewState.COOP_CASHFLOW: return <CoopCashFlow />;
            
            // Store Module
            case ViewState.STORE_POS: return <StorePOS />;
            case ViewState.STORE_CASHFLOW: return <StoreCashFlow />;
            case ViewState.STORE_INVENTORY: return <StoreInventory />;
            case ViewState.STORE_REPORTS: return <StoreReports />;
            case ViewState.STORE_ACCOUNTING: return <StoreAccounting />;

            // Financial Reports (SAK EP)
            case ViewState.FINANCIAL_BALANCE: return <BalanceSheet />;
            case ViewState.FINANCIAL_PROFIT_LOSS: return <ProfitLoss />;
            case ViewState.FINANCIAL_CASHFLOW: return <CashFlow />;
            case ViewState.FINANCIAL_SUMMARY: return <FinancialSummarySAKEP />;
            
            // Settings & Management
            case ViewState.SHU_MANAGEMENT: return <SHUManagement />;
            case ViewState.SETTINGS_FINANCE: return <FinancialSettings />;
            case ViewState.VOLUNTARY_SAVINGS_MANAGEMENT: return <VoluntarySavingsManagement />;
            case ViewState.SETTINGS_APP: return <SettingsApp />;
            
            default: return <Dashboard />;
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar 
                currentView={currentView} 
                onChangeView={setCurrentView} 
                isMobileOpen={isMobileSidebarOpen}
                setIsMobileOpen={setIsMobileSidebarOpen}
            />

            <main className="flex-1 overflow-x-hidden">
                {/* Mobile Header */}
                <div className="lg:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between no-print">
                    <span className="font-bold text-slate-800">Koperasi Pintar</span>
                    <button onClick={() => setIsMobileSidebarOpen(true)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                        <Menu size={24} />
                    </button>
                </div>

                <div className="p-6 lg:p-8">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <GlobalProvider>
            <AppContent />
        </GlobalProvider>
    );
};

export default App;
