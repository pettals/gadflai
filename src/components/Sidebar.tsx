'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// Lazy load icons using dynamic imports for performance
import dynamic from 'next/dynamic';

const TemplateIcon = dynamic(() => import('./icons/TemplateIcon'), { 
  loading: () => <div className="w-5 h-5 bg-muted rounded animate-pulse" />
});
const RulesIcon = dynamic(() => import('./icons/RulesIcon'), { 
  loading: () => <div className="w-5 h-5 bg-muted rounded animate-pulse" />
});
const AnalyticsIcon = dynamic(() => import('./icons/AnalyticsIcon'), { 
  loading: () => <div className="w-5 h-5 bg-muted rounded animate-pulse" />
});

interface SidebarProps {
  activeRoute: string;
  className?: string;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

// Memoized navigation items for performance
const navigationItems: NavItem[] = [
  {
    href: '/templates',
    label: 'Templates',
    icon: TemplateIcon,
    description: 'Manage ad templates and upload new ones'
  },
  {
    href: '/rules',
    label: 'Rules',
    icon: RulesIcon,
    description: 'Create and edit automation rules'
  },
  {
    href: '/analytics',
    label: 'Analytics',
    icon: AnalyticsIcon,
    description: 'View performance metrics and insights'
  }
];

export const Sidebar = memo<SidebarProps>(({ activeRoute, className }) => {
  const pathname = usePathname();

  return (
    <nav 
      role="navigation" 
      aria-label="Main navigation"
      className={cn(
        "flex flex-col w-64 h-full bg-card border-r border-border",
        "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
        className
      )}
    >
      {/* Logo/Brand */}
      <div className="p-6 border-b border-border">
        <Link 
          href="/"
          className="flex items-center space-x-2 text-xl font-semibold text-foreground hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          aria-label="Navigate to dashboard home"
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">G</span>
          </div>
          <span>Gadflai</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-4 py-6">
        <ul role="list" className="space-y-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href || activeRoute === item.href;
            const IconComponent = item.icon;
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  aria-describedby={`nav-desc-${item.href.replace('/', '')}`}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground"
                  )}
                >
                  <IconComponent 
                    className={cn(
                      "w-5 h-5 flex-shrink-0",
                      isActive ? "text-primary-foreground" : "text-muted-foreground"
                    )}
                  />
                  <span className="flex-1">{item.label}</span>
                </Link>
                
                {/* Hidden description for screen readers */}
                <span 
                  id={`nav-desc-${item.href.replace('/', '')}`}
                  className="sr-only"
                >
                  {item.description}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer/User Section */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
          aria-label="Open user settings"
        >
          <div className="w-6 h-6 bg-muted rounded-full mr-3" />
          <span className="text-sm">Settings</span>
        </Button>
      </div>
    </nav>
  );
});

Sidebar.displayName = 'Sidebar';
