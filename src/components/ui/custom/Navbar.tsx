import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import type { UserRole } from '@/types';
import {
  Utensils,
  Heart,
  Truck,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Home,
  MapPin,
  BarChart3,

} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const roleConfig: Record<UserRole, { label: string; icon: React.ElementType; color: string }> = {
  guest: { label: 'Guest', icon: User, color: 'text-gray-600' },
  donor: { label: 'Restaurant', icon: Utensils, color: 'text-emerald-600' },
  ngo: { label: 'NGO', icon: Heart, color: 'text-blue-600' },
  volunteer: { label: 'Volunteer', icon: Truck, color: 'text-teal-600' },
  admin: { label: 'Admin', icon: User, color: 'text-purple-600' },
};

const getNavLinks = (role: UserRole) => {
  const common = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/impact', label: 'Impact', icon: BarChart3 },
  ];

  switch (role) {
    case 'donor':
      return [
        ...common,
        { to: '/donor/dashboard', label: 'Dashboard', icon: BarChart3 },
        { to: '/donor/donations', label: 'My Donations', icon: Utensils },
      ];
    case 'ngo':
      return [
        ...common,
        { to: '/ngo/marketplace', label: 'Marketplace', icon: MapPin },
        { to: '/ngo/claims', label: 'My Claims', icon: Heart },
      ];
    case 'volunteer':
      return [
        ...common,
        { to: '/volunteer/tasks', label: 'Task Board', icon: Truck },
        { to: '/volunteer/deliveries', label: 'Deliveries', icon: MapPin },
      ];
    default:
      return common;
  }
};

export const Navbar: React.FC = () => {
  const { user, role, isAuthenticated, logout, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentRole = role;
  const RoleIcon = roleConfig[currentRole].icon;
  const navLinks = getNavLinks(currentRole);

  const handleRoleSwitch = (newRole: UserRole) => {
    switchRole(newRole);
    switch (newRole) {
      case 'donor':
        navigate('/donor/dashboard');
        break;
      case 'ngo':
        navigate('/ngo/marketplace');
        break;
      case 'volunteer':
        navigate('/volunteer/tasks');
        break;
      default:
        navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900 hidden sm:block">
              SmartFood<span className="text-emerald-600">Relief</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Side - Role Switcher & Auth */}
          <div className="flex items-center gap-2">
            {/* Role Switcher Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 text-sm font-medium"
                >
                  <div className={`w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center ${roleConfig[currentRole].color}`}>
                    <RoleIcon className="w-4 h-4" />
                  </div>
                  <span className="hidden sm:inline">{roleConfig[currentRole].label}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {(Object.keys(roleConfig) as UserRole[]).filter(r => r !== 'admin').map((r) => {
                  const Icon = roleConfig[r].icon;
                  return (
                    <DropdownMenuItem
                      key={r}
                      onClick={() => handleRoleSwitch(r)}
                      className={`flex items-center gap-2 cursor-pointer ${
                        currentRole === r ? 'bg-emerald-50' : ''
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${roleConfig[r].color}`} />
                      <span>{roleConfig[r].label}</span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <img
                      src={user?.avatar || 'https://via.placeholder.com/32'}
                      alt={user?.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="hidden sm:inline text-sm font-medium">{user?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => navigate('/auth')}
                className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-4 sm:px-6"
              >
                <span className="hidden sm:inline">Get Started</span>
                <span className="sm:hidden">Join</span>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
