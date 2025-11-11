import { Home, Users, CreditCard, DollarSign, FileText, BarChart3, Radio, Tv, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { icon: Home, label: 'Dashboard', id: 'dashboard' },
  { icon: Users, label: 'Customers', id: 'customers' },
  { icon: CreditCard, label: 'Tariff Plans', id: 'tariff' },
  { icon: DollarSign, label: 'Finance', id: 'finance' },
  { icon: FileText, label: 'Complaints', id: 'complaints' },
  { icon: BarChart3, label: 'Reports', id: 'reports' },
  { icon: Radio, label: 'OTT', id: 'ott' },
  { icon: Tv, label: 'IPTV', id: 'iptv' },
];

export function Sidebar({ isOpen, onClose, activeTab, onTabChange }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        className="w-64 bg-slate-900 text-slate-300 h-screen fixed left-0 top-0 overflow-y-auto border-r border-slate-800 z-50 lg:translate-x-0"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Eye className="w-6 h-6 text-blue-500" />
              <span className="text-lg text-white">ONE RADIUS</span>
            </div>
            <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="ml-auto w-2 h-2 bg-white rounded-full"
                    />
                  )}
                </motion.div>
              );
            })}
          </nav>
        </div>
      </motion.div>
    </>
  );
}
