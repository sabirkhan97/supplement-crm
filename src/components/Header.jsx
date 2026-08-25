import React from 'react';
import { Sun, Moon, Dumbbell, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = ({ urgentCount, onAlertsClick }) => {
  const { isDark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-gray-700/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Dumbbell size={18} className="text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-display text-xl text-gray-900 dark:text-white tracking-wide leading-none">
                BHAGAT NUTRITION
              </h1>
              <p className="text-[10px] font-medium text-orange-500 tracking-widest uppercase leading-none mt-0.5">
                Customer CRM
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {urgentCount > 0 && (
              <button
                onClick={onAlertsClick}
                className="relative flex items-center gap-1.5 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 border border-red-200 dark:border-red-800"
              >
                <Bell size={15} className="animate-pulse-dot" />
                <span className="hidden sm:inline">{urgentCount} Need Contact</span>
                <span className="sm:hidden">{urgentCount}</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggle}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
