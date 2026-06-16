import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Zap,
  LayoutDashboard,
  Layers,
  CircleDot,
  Wrench,
  Thermometer,
  Droplets,
  FlaskConical,
  Truck,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { PROCESS_MODULES } from '@/types';
import type { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Layers,
  CircleDot,
  Wrench,
  Thermometer,
  Droplets,
  FlaskConical,
  Truck,
};

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useStore();
  const location = useLocation();
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(PROCESS_MODULES.map((m) => m.key))
  );

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-steel-800 border-r border-steel-600 transition-all duration-300',
        sidebarCollapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="flex items-center gap-2 px-4 h-14 border-b border-steel-600 shrink-0">
        <Zap className="w-6 h-6 text-amber-500 shrink-0" />
        {!sidebarCollapsed && (
          <span className="text-amber-500 font-bold text-sm whitespace-nowrap">
            变压器制造管理
          </span>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2 scrollbar-thin">
        <NavLink
          to="/"
          className={({ isActive }) =>
            cn(
              'flex items-center px-3 py-2.5 text-sm transition-colors',
              isActive && location.pathname === '/'
                ? 'text-amber-500 bg-steel-700'
                : 'text-steel-200 hover:text-amber-400 hover:bg-steel-700/50'
            )
          }
        >
          <LayoutDashboard className="w-5 h-5 shrink-0" />
          {!sidebarCollapsed && <span className="ml-3">生产总览</span>}
        </NavLink>

        {PROCESS_MODULES.map((mod) => {
          const Icon = ICON_MAP[mod.icon];
          const isActive = location.pathname.startsWith(`/${mod.key}`);
          const isExpanded = expandedGroups.has(mod.key);

          return (
            <div key={mod.key}>
              <button
                onClick={() => toggleGroup(mod.key)}
                className={cn(
                  'flex items-center w-full px-3 py-2.5 text-sm transition-colors',
                  isActive
                    ? 'text-amber-500 bg-steel-700'
                    : 'text-steel-200 hover:text-amber-400 hover:bg-steel-700/50'
                )}
              >
                {Icon && <Icon className="w-5 h-5 shrink-0" />}
                {!sidebarCollapsed && (
                  <>
                    <span className="ml-3 flex-1 text-left">{mod.label}</span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </>
                )}
              </button>

              {!sidebarCollapsed && isExpanded && (
                <div className="ml-5 border-l border-steel-600">
                  {mod.subProcesses.map((sub) => (
                    <NavLink
                      key={sub.key}
                      to={sub.path}
                      className={({ isActive: active }) =>
                        cn(
                          'block px-3 py-1.5 text-xs transition-colors',
                          active
                            ? 'text-amber-400 bg-steel-700/60'
                            : 'text-steel-300 hover:text-amber-400 hover:bg-steel-700/40'
                        )
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-steel-600 p-2 shrink-0">
        <button
          onClick={toggleSidebar}
          className="flex items-center justify-center w-full py-2 rounded text-steel-300 hover:text-amber-400 hover:bg-steel-700/50 transition-colors"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="w-5 h-5" />
          ) : (
            <PanelLeftClose className="w-5 h-5" />
          )}
        </button>
      </div>
    </aside>
  );
}
