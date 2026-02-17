import { Menu, Search, User, Heart, ShoppingCart } from "lucide-react";
import { useEffect, Suspense, useMemo, useState } from 'react';
import { CartForm } from '@shopify/hydrogen';
import { useCartFetchers } from '~/hooks/useCartFetchers';
import { useIsHydrated } from '~/hooks/useIsHydrated';
import { useParams, Form, Await, useRouteLoaderData, useRevalidator } from '@remix-run/react';
import { Link } from '~/components/Link';
import { MegaMenu } from '~/components/MegaMenu';
import type { RootLoader } from '~/root';

interface HeaderProps {
  openCart: () => void;
  closeCart: () => void;
  isCartOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  isMenuOpen: boolean;
}

const Header = ({
  openCart,
  closeCart,
  isCartOpen,
  openMenu,
  closeMenu,
  isMenuOpen,
}: HeaderProps) => {
  const params = useParams();
  const rootData = useRouteLoaderData<RootLoader>('root');
  const isHydrated = useIsHydrated();
  const revalidator = useRevalidator();

  const addToCartFetchers = useCartFetchers(CartForm.ACTIONS.LinesAdd);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  // toggle cart drawer when adding to cart
  useEffect(() => {
    if (addToCartFetchers.length > 0) {
      openCart();
    }
  }, [addToCartFetchers.length, openCart]);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 max-w-[1920px] mx-auto">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Menu className="w-6 h-6" />
            <span className="text-xs font-semibold leading-tight hidden sm:block">
              ALL<br />SPORTS
            </span>
          </button>

          {/* Logo */}
          <a href="/" className="flex items-center">
            <svg viewBox="0 0 200 40" className="h-8 w-auto">
              <text x="30" y="28" className="fill-primary font-bold text-2xl">DECATHLON</text>
              <circle cx="15" cy="20" r="12" className="fill-primary" />
              <path d="M8 20 Q15 12 22 20 Q15 28 8 20" className="fill-background" />
            </svg>
          </a>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-4 hidden md:block">
          <Form
            method="get"
            action={params.locale ? `/${params.locale}/search` : '/search'}
            className="relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              type="search"
              name="q"
              placeholder='Search for "Running Shoes"'
              className="w-full pl-12 pr-4 py-2.5 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </Form>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-4">

          {/* Icon Links */}
          <nav className="flex items-center gap-1 sm:gap-3">
            {/* Account Link with Login State */}
            <Suspense fallback={
              <Link
                to="/account/login"
                className="flex flex-col items-center p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 hidden sm:block">Sign In</span>
              </Link>
            }>
              <Await resolve={rootData?.isLoggedIn}>
                {(isLoggedIn) => (
                  isLoggedIn ? (
                    <a href="/account" className="flex flex-col items-center p-2 hover:bg-secondary rounded-lg transition-colors">
                      <User className="w-5 h-5" />
                      <span className="text-[10px] mt-0.5 hidden sm:block">Account</span>
                    </a>
                  ) : (
                    <Link
                      to="/account/login"
                      className="flex flex-col items-center p-2 hover:bg-secondary rounded-lg transition-colors"
                    >
                      <User className="w-5 h-5" />
                      <span className="text-[10px] mt-0.5 hidden sm:block">Sign In</span>
                    </Link>
                  )
                )}
              </Await>
            </Suspense>


            <a href="#" className="flex flex-col items-center p-2 hover:bg-secondary rounded-lg transition-colors">
              <Heart className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 hidden sm:block">Wishlist</span>
            </a>

            {/* Cart with Count Badge */}
            <Suspense fallback={
              <Link
                to="/cart"
                className="flex flex-col items-center p-2 hover:bg-secondary rounded-lg transition-colors relative"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 hidden sm:block">Cart</span>
              </Link>
            }>
              <Await key={addToCartFetchers.length} resolve={rootData?.cart}>
                {(cart) => {
                  const cartCount = cart?.totalQuantity || 0;

                  // Calculate optimistic count by adding pending items
                  let optimisticCount = cartCount;
                  for (const fetcher of addToCartFetchers) {
                    if (fetcher.formData) {
                      const formInputs = CartForm.getFormInput(fetcher.formData);
                      const inputs = formInputs.inputs as {
                        lines?: Array<{ quantity?: number }>
                      };

                      if (inputs?.lines?.length) {
                        for (const line of inputs.lines) {
                          optimisticCount += (line.quantity || 1);
                        }
                      }
                    }
                  }

                  return (
                    <Link
                      to="/cart"
                      className="flex flex-col items-center p-2 hover:bg-secondary rounded-lg transition-colors relative"
                    >
                      <div className="relative">
                        <ShoppingCart className="w-5 h-5" />
                        {optimisticCount > 0 && (
                          <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                            {optimisticCount}
                          </div>
                        )}
                      </div>
                      <span className="text-[10px] mt-0.5 hidden sm:block">Cart</span>
                    </Link>
                  );
                }}
              </Await>
            </Suspense>
          </nav>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 md:hidden">
        <Form
          method="get"
          action={params.locale ? `/${params.locale}/search` : '/search'}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <input
            type="search"
            name="q"
            placeholder='Search for "Running Shoes"'
            className="w-full pl-12 pr-4 py-2.5 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </Form>
      </div>

      {/* Mega Menu */}
      <MegaMenu isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />
    </header>
  );
};

export default Header;
