import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarClock,
  Users,
  ClipboardList,
  BedDouble,
  AlertTriangle,
  Clock,
  BarChart3,
  Settings,
  Menu,
  X,
} from 'lucide-react';
import { useAppStore } from '../stores/appStore';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/', label: '业务入口', icon: LayoutDashboard },
  { path: '/shift-templates', label: '班次模板', icon: CalendarClock },
  { path: '/nurses', label: '护理人员', icon: Users },
  { path: '/handover-items', label: '交接事项', icon: ClipboardList },
  { path: '/bedside-tasks', label: '床旁任务', icon: BedDouble },
  { path: '/gap-requests', label: '缺口申请', icon: AlertTriangle },
  { path: '/overtime-records', label: '加班记录', icon: Clock },
  { path: '/statistics', label: '统计分析', icon: BarChart3 },
  { path: '/settings', label: '配置管理', icon: Settings },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-600 text-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={toggleSidebar} className="p-1 hover:bg-primary-700 rounded">
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-xl font-bold">护理班次交接协同台</h1>
          </div>
          <div className="text-sm">
            <span className="opacity-80">今日：</span>
            <span className="font-medium">{new Date().toLocaleDateString('zh-CN')}</span>
          </div>
        </div>
      </header>

      <aside
        className={`fixed top-14 left-0 h-[calc(100vh-56px)] bg-white shadow-lg transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: '220px' }}
      >
        <nav className="p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main
        className={`pt-14 transition-all duration-300 ${
          sidebarOpen ? 'ml-[220px]' : 'ml-0'
        }`}
      >
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
