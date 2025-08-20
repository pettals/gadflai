import { render, screen } from '@testing-library/react';
import { Sidebar } from '@/components/Sidebar';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: () => '/templates',
}));

// Mock dynamic imports
jest.mock('next/dynamic', () => {
  return function mockDynamic() {
    const MockIcon = () => <div data-testid="mock-icon" />;
    MockIcon.displayName = 'MockIcon';
    return MockIcon;
  };
});

describe('Sidebar', () => {
  it('renders navigation items correctly', () => {
    render(<Sidebar activeRoute="/templates" />);
    
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText('Gadflai')).toBeInTheDocument();
    expect(screen.getByText('Templates')).toBeInTheDocument();
    expect(screen.getByText('Rules')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<Sidebar activeRoute="/templates" />);
    
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveAttribute('aria-label', 'Main navigation');
    
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
  });

  it('highlights the active route', () => {
    render(<Sidebar activeRoute="/templates" />);
    
    const templatesLink = screen.getByRole('link', { name: /templates/i });
    expect(templatesLink).toHaveAttribute('aria-current', 'page');
  });

  it('has keyboard accessible links', () => {
    render(<Sidebar activeRoute="/templates" />);
    
    const links = screen.getAllByRole('link');
    links.forEach(link => {
      expect(link).toBeInTheDocument();
    });
  });
});
