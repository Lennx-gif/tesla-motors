import { render, screen, fireEvent, act } from '@testing-library/react';
import React from 'react';
import { ErrorBoundary } from '../ErrorBoundary';
import { vi } from 'vitest';

const ProblemChild = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error('Test error');
  }
  return <div>Success</div>;
};





describe('ErrorBoundary', () => {
  it('catches errors and displays the fallback UI', () => {
    render(
      <ErrorBoundary>
        <ProblemChild shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Something went wrong:')).toBeInTheDocument();
    expect(screen.getByText('Test error')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();

    // Ensure success component is not rendered
    expect(screen.queryByText('Success')).not.toBeInTheDocument();
  });

  it('resets the error boundary when "Try again" is clicked', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const shouldThrowRef = { current: true };

    const RefProblemChild = ({ shouldThrow }: { shouldThrow: { current: boolean } }) => {
      if (shouldThrow.current) {
        throw new Error('Test error');
      }
      return <div>Success</div>;
    };

    render(
      <ErrorBoundary onReset={() => {
        console.log('Error boundary reset');
        shouldThrowRef.current = false;
      }}>
        <RefProblemChild shouldThrow={shouldThrowRef} />
      </ErrorBoundary>
    );

    // Initially, the error boundary should catch the error and display fallback
    expect(screen.getByText('Something went wrong:')).toBeInTheDocument();
    expect(screen.getByText('Test error')).toBeInTheDocument();

    // Click "Try again" button in the FallbackComponent
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    });
    
    // Now, the original component should render successfully
    expect(screen.queryByText('Something went wrong:')).not.toBeInTheDocument();
    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(consoleSpy).toHaveBeenCalledWith('Error boundary reset');
    
    consoleSpy.mockRestore();
  });

  it('renders children normally when no error occurs', () => {
    render(
      <ErrorBoundary>
        <ProblemChild shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.queryByText('Something went wrong:')).not.toBeInTheDocument();
  });
});
