import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useColorScheme as RNColorScheme } from 'react-native';

export type Theme = 'light' | 'dark';
export type Language = 'lao' | 'thai' | 'eng' | 'chi' | 'vie';
export type Currency = 'LAK' | 'USD' | 'THB';

export type Product = {
  id: string;
  name: string;
  price: number;
  barcode: string;
  image?: string;
  category: string;
};

export type CartItem = Product & { quantity: number };

const translations = {
  eng: {
    settings: 'Settings',
    language: 'Language',
    currency: 'Currency',
    dark_mode: 'Dark Mode',
    logout: 'Logout',
    dashboard: 'Dashboard',
    products: 'Products',
    reports: 'Reports',
  },
  lao: {
    settings: 'ຕັ້ງຄ່າ',
    language: 'ພາສາ',
    currency: 'ສະກຸນເງິນ',
    dark_mode: 'ໂໝດມືດ',
    logout: 'ອອກຈາກລະບົບ',
    dashboard: 'ໜ້າຫຼັກ',
    products: 'ສິນຄ້າ',
    reports: 'ລາຍງານ',
  },
  thai: {
    settings: 'ตั้งค่า',
    language: 'ภาษา',
    currency: 'สกุลเงิน',
    dark_mode: 'โหมดมืด',
    logout: 'ออกจากระบบ',
    dashboard: 'หน้าหลัก',
    products: 'สินค้า',
    reports: 'รายงาน',
  },
  chi: {
    settings: '设置',
    language: '语言',
    currency: '货币',
    dark_mode: '深色模式',
    logout: '登出',
    dashboard: '仪表板',
    products: '产品',
    reports: '报告',
  },
  vie: {
    settings: 'Cài đặt',
    language: 'Ngôn ngữ',
    currency: 'Tiền tệ',
    dark_mode: 'Chế độ tối',
    logout: 'Đăng xuất',
    dashboard: 'Bảng điều khiển',
    products: 'Sản phẩm',
    reports: 'Báo cáo',
  }
};

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Pepsi 500ml', price: 10000, barcode: '123456', category: 'Drinks' },
  { id: '2', name: 'Beerlao 640ml', price: 18000, barcode: '654321', category: 'Drinks' },
  { id: '3', name: 'M-150', price: 7000, barcode: '111222', category: 'Energy' },
  { id: '4', name: 'Lays Classic', price: 12000, barcode: '333444', category: 'Snacks' },
];

type AppContextType = {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  t: (key: string) => string;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  products: Product[];
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const systemColorScheme = RNColorScheme();
  const [theme, setTheme] = useState<Theme>(systemColorScheme || 'light');
  const [language, setLanguageState] = useState<Language>('eng');
  const [currency, setCurrencyState] = useState<Currency>('LAK');
  const [cart, setCart] = useState<CartItem[]>([]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const setLanguage = (lang: Language) => setLanguageState(lang);
  const setCurrency = (curr: Currency) => setCurrencyState(curr);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['eng']] || key;
  };

  return (
    <AppContext.Provider value={{ 
      theme, toggleTheme, language, setLanguage, currency, setCurrency, t, 
      cart, addToCart, removeFromCart, clearCart, products: MOCK_PRODUCTS 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
