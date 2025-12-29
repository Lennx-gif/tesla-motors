import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import PageTemplate from '../PageTemplate';

const renderPageTemplate = (props: any = {}) => {
  const defaultProps = {
    title: 'Test Page',
    description: 'Test description',
    children: <div>Test content</div>,
    ...props
  };

  return render(
    <BrowserRouter>
      <PageTemplate {...defaultProps} />
    </BrowserRouter>
  );
};

describe('PageTemplate Component', () => {
  it('should render page title and description', () => {
    renderPageTemplate();

    expect(screen.getByText('Test Page')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('should render children content', () => {
    renderPageTemplate();

    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('should render breadcrumbs when provided', () => {
    const breadcrumbs = [
      { label: 'Parent', path: '/parent' },
      { label: 'Current Page' }
    ];

    renderPageTemplate({ breadcrumbs });

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Parent')).toBeInTheDocument();
    expect(screen.getByText('Current Page')).toBeInTheDocument();
  });

  it('should render breadcrumb links correctly', () => {
    const breadcrumbs = [
      { label: 'Parent', path: '/parent' },
      { label: 'Current Page' }
    ];

    renderPageTemplate({ breadcrumbs });

    const dashboardLink = screen.getByText('Dashboard').closest('a');
    expect(dashboardLink).toHaveAttribute('href', '/');

    const parentLink = screen.getByText('Parent').closest('a');
    expect(parentLink).toHaveAttribute('href', '/parent');

    // Current page should not be a link
    const currentPage = screen.getByText('Current Page');
    expect(currentPage.closest('a')).toBeNull();
  });

  it('should not render breadcrumbs when not provided', () => {
    renderPageTemplate({ breadcrumbs: [] });

    // Should not find breadcrumb navigation
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('should render actions when provided', () => {
    const actions = <button>Test Action</button>;
    renderPageTemplate({ actions });

    expect(screen.getByText('Test Action')).toBeInTheDocument();
  });

  it('should not render actions section when not provided', () => {
    renderPageTemplate();

    expect(screen.queryByText('Test Action')).not.toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = renderPageTemplate({ className: 'custom-class' });

    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('should render without description', () => {
    renderPageTemplate({ description: undefined });

    expect(screen.getByText('Test Page')).toBeInTheDocument();
    expect(screen.queryByText('Test description')).not.toBeInTheDocument();
  });

  it('should have proper page header styling', () => {
    renderPageTemplate();

    const pageHeader = screen.getByText('Test Page').closest('.bg-gradient-to-r');
    expect(pageHeader).toHaveClass(
      'bg-gradient-to-r',
      'from-gray-800',
      'to-gray-700',
      'rounded-xl',
      'p-6',
      'border',
      'border-gray-600'
    );
  });

  it('should have proper spacing and layout structure', () => {
    const { container } = renderPageTemplate();

    const mainContainer = container.firstChild;
    expect(mainContainer).toHaveClass('space-y-6');

    const contentContainer = screen.getByText('Test content').closest('.space-y-6');
    expect(contentContainer).toBeInTheDocument();
  });
});