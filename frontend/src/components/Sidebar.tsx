import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  Home,
  Calendar,
  FileText,
  Pill,
  Video,
  User,
  ShoppingBag,
  ShoppingCart,
  Package,
  Circle,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

const iconMap: Record<string, any> = {
  home: Home,
  calendar: Calendar,
  'file-medical': FileText,
  pills: Pill,
  video: Video,
  user: User,
  'shopping-bag': ShoppingBag,
  'shopping-cart': ShoppingCart,
  package: Package,
  circle: Circle,
};

interface NavItem {
  name: string;
  icon: string;
  route: string;
}

const navItems: NavItem[] = [

];

export default function Sidebar() {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">onl 13</h1>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon] || Circle;
          const isActive = location.pathname === item.route || location.pathname.startsWith(item.route + '/');

          return (
            <Link
              key={item.name}
              to={item.route}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

    <div className="p-4 border-t border-gray-200">
      <Button
        variant="ghost"
        className="w-full justify-start text-gray-700 hover:bg-gray-100"
        onClick={handleLogout}
      >
        <LogOut className="h-5 w-5 mr-2" />
        Logout
      </Button>
      <p className="text-xs text-gray-500 mt-2">
        Built with Fluxez
      </p>
    </div>
    </div>
  );
}