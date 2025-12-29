import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import NavigationGroup from '../NavigationGroup';
import type { NavigationItem } from '../../types';

describe('NavigationGroup Component', () => {
  const mockItems: NavigationItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'LayoutDashboard',
      path: '/',
      group: 'MAIN',
      requiresAuth: true,
    },
    {
      id: 'deposit',
      label: 'Deposit',
      icon: 'CreditCard',
      path: '/deposit',
      group: 'MAIN',
      requiresAuth: true,
    },
  ];

  const mockOnItemClick = vi.fn();

  beforeEach(() => {
    mockOnItemClick.mockClear();
  });

  it('should render group title when expanded', () => {
    render(
      <NavigationGroup
        title="Main"
        items={mockItems}
        isCollapsed={false}
        currentPath="/"
        onItemClick={mockOnItemClick}
      />
    );

    expect(screen.getByText('Main')).toBeInTheDocument();
  });

  it('should not render group title when collapsed', () => {
    render(
      <NavigationGroup
        title="Main"
        items={mockItems}
        isCollapsed={true}
        currentPath="/"
        onItemClick={mockOnItemClick}
      />
    );

    expect(screen.queryByText('MAIN')).not.toBeInTheDocument();
  });

  it('should render all navigation items', () => {
    render(
      <NavigationGroup
        title="Main"
        items={mockItems}
        isCollapsed={false}
        currentPath="/"
        onItemClick={mockOnItemClick}
      />
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Deposit')).toBeInTheDocument();
  });

  it('should mark active item correctly', () => {
    render(
      <NavigationGroup
        title="Main"
        items={mockItems}
        isCollapsed={false}
        currentPath="/"
        onItemClick={mockOnItemClick}
      />
    );

    const buttons = screen.getAllByRole('button');
    const dashboardButton = buttons.find(button => 
      button.getAttribute('aria-label') === 'Dashboard'
    );
    
    expect(dashboardButton).toHaveClass('bg-red-600', 'text-white');
  });

  it('should return null when no items provided', () => {
    const { container } = render(
      <NavigationGroup
        title="Empty"
        items={[]}
        isCollapsed={false}
        currentPath="/"
        onItemClick={mockOnItemClick}
      />
    );

    expect(container.firstChild).toBeNull();
  });
});