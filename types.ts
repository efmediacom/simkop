
export enum ViewState {
    DASHBOARD = 'DASHBOARD',
    MEMBERS = 'MEMBERS',
    SAVINGS_TRANS = 'SAVINGS_TRANS',
    SAVINGS_REPORT = 'SAVINGS_REPORT',
    WITHDRAWAL = 'WITHDRAWAL',
    COOP_CASHFLOW = 'COOP_CASHFLOW',
    STORE_POS = 'STORE_POS',
    STORE_CASHFLOW = 'STORE_CASHFLOW',
    STORE_INVENTORY = 'STORE_INVENTORY',
    STORE_REPORTS = 'STORE_REPORTS',
    STORE_ACCOUNTING = 'STORE_ACCOUNTING',
    FINANCIAL_BALANCE = 'FINANCIAL_BALANCE',
    FINANCIAL_PROFIT_LOSS = 'FINANCIAL_PROFIT_LOSS',
    FINANCIAL_CASHFLOW = 'FINANCIAL_CASHFLOW',
    FINANCIAL_SUMMARY = 'FINANCIAL_SUMMARY',
    SETTINGS_FINANCE = 'SETTINGS_FINANCE',
    SHU_MANAGEMENT = 'SHU_MANAGEMENT', 
    VOLUNTARY_SAVINGS_MANAGEMENT = 'VOLUNTARY_SAVINGS_MANAGEMENT',
    SETTINGS_APP = 'SETTINGS_APP'
}

export interface SavingsTransactionHistory {
    id: string;
    date: string;
    type: 'Principal' | 'Mandatory' | 'Voluntary' | 'Withdrawal';
    amount: number;
    description: string;
}

export interface SavingsProfile {
    principal: number; // Simpanan Pokok
    mandatory: number; // Simpanan Wajib
    voluntary: number; // Simpanan Sukarela
    hasPaidPrincipal: boolean;
    paidMandatoryMonths: string[]; // Format: "YYYY-MM"
}

export interface Member {
    id: string;
    name: string;
    address: string; // Added Address
    joinDate: string;
    balance: number; // Total Balance
    savingsProfile?: SavingsProfile; // Detail Simpanan
    transactionHistory?: SavingsTransactionHistory[]; // Riwayat untuk CRUD
    status: 'Active' | 'Inactive';
    // For Simulation Mocking
    storeSpending?: number; 
}

// Updated Product Interface
export interface Product {
    id: string;
    name: string;
    priceMember: number; // Harga Anggota
    pricePublic: number; // Harga Umum
    purchasePrice: number; // Harga Beli (HPP)
    stock: number;
    category: string;
    supplier?: string;
}

export interface StoreTransaction {
    id: string;
    date: string;
    customerType: 'Member' | 'Public';
    memberId?: string; // New: Link transaction to specific member for SHU
    customerName?: string; 
    items: { productId: string; productName: string; qty: number; price: number; subtotal: number }[];
    totalAmount: number;
    paymentMethod: 'Cash' | 'Savings';
}

export interface StoreCashFlowEntry {
    id: string;
    date: string;
    type: 'Income' | 'Expense'; // Expense includes Stock Purchase
    category: 'Penjualan' | 'Belanja Stok' | 'Operasional Toko' | 'Modal Masuk' | 'Lainnya';
    description: string;
    amount: number;
    supplier?: string; // For Stock Purchase
}

export interface Transaction {
    id: string;
    date: string;
    type: 'Income' | 'Expense';
    category: string;
    amount: number;
    description: string;
}

export interface CoopTransaction {
    id: string;
    date: string;
    category: 'Operasional' | 'Simpanan Masuk' | 'Pencairan Anggota' | 'Modal Toko' | 'Lainnya';
    description: string;
    type: 'Income' | 'Expense';
    amount: number;
    sourceOfFund?: 'Simpanan Pokok' | 'Simpanan Wajib' | 'Simpanan Sukarela' | 'Kas Umum' | ''; 
}

export interface FinancialSummary {
    assets: number;
    liabilities: number;
    equity: number;
    revenue: number;
    expenses: number;
}

export interface ProfitAllocationItem {
    id: string;
    name: string;
    percentage: number;
    isShuSource: boolean; // If true, this item feeds into the SHU Split (Modal vs Anggota)
}

export interface SHUSplitConfig {
    jasaModalPercentage: number;
    jasaAnggotaPercentage: number;
}

// --- NEW TYPES FOR SETTINGS ---

export type UserRole = 'Admin' | 'StoreManager' | 'MemberManager';

export interface AppUser {
    id: string;
    username: string;
    password: string; // In real app, this should be hashed
    role: UserRole;
    lastLogin?: string;
}

export interface CoopProfile {
    name: string;
    address: string;
    phone: string;
    email: string;
    registrationNumber: string;
}

export interface ReceiptSettings {
    headerLine1: string;
    headerLine2: string;
    footerLine1: string;
    logoUrl?: string; // Base64 or URL
    printMethod: 'browser' | 'pdf'; // New
    paperSize: '58mm' | '80mm';     // New
}
