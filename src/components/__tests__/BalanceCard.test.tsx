import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BalanceCard from '../BalanceCard';

describe('BalanceCard Component', () => {
  it('should render balance card with title and formatted amount', () => {
    render(
      <BalanceCard
        title="Test Balance"
        amount={1234.56}
        type="whatsapp"
      />
    );

    expect(screen.getByText('Test Balance')).toBeInTheDocument();
    expect(screen.getByText('$1,234.56')).toBeInTheDocument();
    expect(screen.getByText('Current Balance')).toBeInTheDocument();
  });

  it('should display verified badge for whatsapp balance when verified', () => {
    render(
      <BalanceCard
        title="WhatsApp Balance"
        amount={500}
        type="whatsapp"
        isVerified={true}
      />
    );

    expect(screen.getByText('✓ Verified')).toBeInTheDocument();
  });

  it('should not display verified badge for non-whatsapp balance types', () => {
    render(
      <BalanceCard
        title="Deposit Balance"
        amount={500}
        type="deposit"
        isVerified={true}
      />
    );

    expect(screen.queryByText('✓ Verified')).not.toBeInTheDocument();
  });

  it('should display rank information for whatsapp balance type', () => {
    render(
      <BalanceCard
        title="WhatsApp Balance"
        amount={500}
        type="whatsapp"
      />
    );

    expect(screen.getByText('Rank')).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('should not display rank information for non-whatsapp balance types', () => {
    render(
      <BalanceCard
        title="Deposit Balance"
        amount={500}
        type="deposit"
      />
    );

    expect(screen.queryByText('Rank')).not.toBeInTheDocument();
    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it('should apply correct color scheme for different balance types', () => {
    const { rerender } = render(
      <BalanceCard
        title="WhatsApp Balance"
        amount={500}
        type="whatsapp"
      />
    );

    // Check for green gradient (whatsapp)
    let gradientElement = screen.getByText('WhatsApp Balance').closest('.bg-gradient-to-r');
    expect(gradientElement).toHaveClass('from-green-500', 'to-green-600');

    // Test deposit balance (blue)
    rerender(
      <BalanceCard
        title="Deposit Balance"
        amount={500}
        type="deposit"
      />
    );

    gradientElement = screen.getByText('Deposit Balance').closest('.bg-gradient-to-r');
    expect(gradientElement).toHaveClass('from-blue-500', 'to-blue-600');

    // Test net earnings (red)
    rerender(
      <BalanceCard
        title="Net Earnings"
        amount={500}
        type="netEarnings"
      />
    );

    gradientElement = screen.getByText('Net Earnings').closest('.bg-gradient-to-r');
    expect(gradientElement).toHaveClass('from-red-500', 'to-red-600');
  });

  it('should format large amounts correctly', () => {
    render(
      <BalanceCard
        title="Large Balance"
        amount={1234567.89}
        type="account"
      />
    );

    expect(screen.getByText('$1,234,567.89')).toBeInTheDocument();
  });

  it('should format zero amounts correctly', () => {
    render(
      <BalanceCard
        title="Zero Balance"
        amount={0}
        type="cashback"
      />
    );

    expect(screen.getByText('$0.00')).toBeInTheDocument();
  });

  it('should have hover effects and proper styling', () => {
    render(
      <BalanceCard
        title="Test Balance"
        amount={100}
        type="whatsapp"
      />
    );

    const cardElement = screen.getByText('Test Balance').closest('.bg-white');
    expect(cardElement).toHaveClass(
      'rounded-xl',
      'shadow-lg',
      'border',
      'border-gray-200',
      'hover:shadow-xl',
      'transition-all',
      'duration-300',
      'ease-in-out',
      'transform',
      'hover:-translate-y-1'
    );
  });
});