import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import NavigationItemComponent from '../NavigationItem';
import type { NavigationItem } from '../../types';

describe('NavigationItem Component', () => {
  const mockItem: NavigationItem = {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/',
    group: 'MAIN',
    requiresAuth: true,
  };

  const mockOnClick = vi.fn();

  beforeEach(() => {
    mockOnClick.mockClear();
  });

  it('should render navigation item with icon and label when expanded', () => {
    render(
      <NavigationItemComponent
        item={mockItem}
        isActive={false}
        isCollapsed={false}
        onClick={mockOnClick}
      />
    );

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('should render only icon when collapsed', () => {
    render(
      <NavigationItemComponent
        item={mockItem}
        isActive={false}
        isCollapsed={true}
        onClick={mockOnClick}
      />
    );

    // The main label should not be visible (tooltip is still in DOM but hidden)
    const visibleLabel = screen.queryByText('Dashboard');
    if (visibleLabel) {
      // Check if it's the tooltip (which should be invisible)
      expect(visibleLabel.closest('.opacity-0')).toBeInTheDocument();
    }
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('should apply active styles when active', () => {
    render(
      <NavigationItemComponent
        item={mockItem}
        isActive={true}
        isCollapsed={false}
        onClick={mockOnClick}
      />
    );

    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-red-600', 'text-white');
  });

  it('should call onClick when clicked', () => {
    render(
      <NavigationItemComponent
        item={mockItem}
        isActive={false}
        isCollapsed={false}
        onClick={mockOnClick}
      />
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('should have proper accessibility attributes', () => {
    render(
      <NavigationItemComponent
        item={mockItem}
        isActive={false}
        isCollapsed={false}
        onClick={mockOnClick}
      />
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Dashboard');
  });
});