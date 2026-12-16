import {describe, it, expect, vi} from 'vitest';
import userEvent from '@testing-library/user-event';
import {render, screen, waitFor} from '@testing-library/react';
import Cart from '../pages/Cart/Cart.tsx';
import {MemoryRouter} from 'react-router-dom';
import {CartProvider} from '../context/CartContext';

describe('Cart', () => {
  beforeEach(() => {
    vi.spyOn(window.localStorage.__proto__, 'getItem').mockReturnValue(
      JSON.stringify([
        {
          id: 'prd_c7d2e9b5',
          name: "Baldur's Gate 3 | PC | Steam",
          price: 239,
          icon: 'default',
          quantity: 2,
          totalPrice: 478,
        },
      ]),
    );
  });

  it('renders component with product in Cart', async () => {
    render(
      <MemoryRouter>
        <CartProvider>
          <Cart />
        </CartProvider>
      </MemoryRouter>,
    );

    expect(
      await screen.findByText(/Baldur's Gate 3 | PC | Steam/i),
    ).toBeDefined();
  });

  it('click on "Przejdź do kasy" Button should be clickable', async () => {
    render(
      <MemoryRouter>
        <CartProvider>
          <Cart />
        </CartProvider>
      </MemoryRouter>,
    );

    const buyButton = await screen.findByRole('button', {
      name: /Przejdź do kasy/i,
    });

    expect(buyButton).toBeDefined();
    await userEvent.click(buyButton);
  });
});
