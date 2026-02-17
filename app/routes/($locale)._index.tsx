import {
  defer,
  type MetaArgs,
  type LoaderFunctionArgs,
} from '@shopify/remix-oxygen';
import { Suspense } from 'react';
import { Await, useLoaderData } from '@remix-run/react';
import { getSeoMeta } from '@shopify/hydrogen';

import CategoryCarousel from '~/components/CategoryCarousel';
import HeroBanner from '~/components/HeroBanner';
import ProductSection from '~/components/ProductSection';
import DealsSection from '~/components/DealsSection';
import SportsCircles from '~/components/SportsCircles';
import PromoBanner from '~/components/PromoBanner';

import { PRODUCT_CARD_FRAGMENT } from '~/data/fragments';
import { seoPayload } from '~/lib/seo.server';
import { routeHeaders } from '~/data/cache';

export const headers = routeHeaders;

export async function loader(args: LoaderFunctionArgs) {
  const { params, context } = args;
  const { language, country } = context.storefront.i18n;

  if (
    params.locale &&
    params.locale.toLowerCase() !== `${language}-${country}`.toLowerCase()
  ) {
    throw new Response(null, { status: 404 });
  }

  // Start fetching data
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);

  return defer({ ...deferredData, ...criticalData });
}

async function loadCriticalData({ context, request }: LoaderFunctionArgs) {
  const [{ shop, collections }] = await Promise.all([
    context.storefront.query(HOMEPAGE_SEO_QUERY),
  ]);

  return {
    shop,
    collections,
    seo: seoPayload.home({ url: request.url }),
  };
}

function loadDeferredData({ context }: LoaderFunctionArgs) {
  const { language, country } = context.storefront.i18n;

  const popularProducts = context.storefront
    .query(POPULAR_PRODUCTS_QUERY, {
      variables: { country, language, first: 10 },
    })
    .catch((error) => {
      console.error(error);
      return null;
    });

  const lastChanceProducts = context.storefront
    .query(SALE_PRODUCTS_QUERY, {
      variables: { country, language, first: 8 },
    })
    .catch((error) => {
      console.error(error);
      return null;
    });

  const cycleProducts = context.storefront
    .query(CYCLE_PRODUCTS_QUERY, {
      variables: { country, language, first: 6 },
    })
    .catch((error) => {
      console.error(error);
      return null;
    });

  return {
    popularProducts,
    lastChanceProducts,
    cycleProducts,
  };
}

export const meta = ({ matches }: MetaArgs<typeof loader>) => {
  return getSeoMeta(...matches.map((match) => (match.data as any).seo));
};

// Top categories data
const topCategories = [
  { name: "Winter Ready", image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=200&q=80" },
  { name: "Activewear", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80" },
  { name: "Gym & Fitness", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80" },
  { name: "Cycles", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=200&q=80" },
  { name: "Hiking & Trekking", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=200&q=80" },
  { name: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80" },
  { name: "Bag & Backpacks", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&q=80" },
  { name: "Sports Accessories", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&q=80" },
];

const secondCategories = [
  { name: "Jackets", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80" },
  { name: "Pants", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=200&q=80" },
  { name: "Shorts", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=200&q=80" },
  { name: "Football", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=200&q=80" },
  { name: "Tents", image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=200&q=80" },
  { name: "Towels", image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=200&q=80" },
  { name: "Running Shoes", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=200&q=80" },
  { name: "T-shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80" },
];

// Helper function to format Shopify products
function formatShopifyProducts(products: any) {
  if (!products || !products.nodes) return [];

  return products.nodes.map((product: any, index: number) => {
    const variant = product.variants?.nodes?.[0];
    const price = variant?.price?.amount ? parseFloat(variant.price.amount) : 0;
    const compareAtPrice = variant?.compareAtPrice?.amount
      ? parseFloat(variant.compareAtPrice.amount)
      : undefined;

    // Generate deterministic review count based on product ID to avoid hydration mismatch
    const idHash = product.id ? parseInt(product.id.replace(/\D/g, '').slice(-4) || '1000') : 1000 + index;
    const reviewCount = (idHash % 4000) + 500; // Range: 500-4500

    return {
      image: variant?.image?.url || product.featuredImage?.url || product.images?.nodes[0]?.url || '',
      brand: product.vendor || 'DECATHLON',
      name: product.title,
      price: Math.round(price),
      originalPrice: compareAtPrice ? Math.round(compareAtPrice) : undefined,
      rating: 4.5,
      reviews: reviewCount.toString(),
      badge: compareAtPrice && compareAtPrice > price ? 'sale' as const : undefined,
      handle: product.handle,
      variantId: variant?.id,
      availableForSale: variant?.availableForSale ?? true,
    };
  });
}

export default function Homepage() {
  const {
    popularProducts,
    lastChanceProducts,
    cycleProducts,
  } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-background">
      {/* Top Categories */}
      <div className="max-w-[1920px] mx-auto px-4">
        <CategoryCarousel categories={topCategories} />
      </div>

      {/* Hero Banner */}
      <HeroBanner />

      {/* Second Categories */}
      <div className="max-w-[1920px] mx-auto px-4">
        <CategoryCarousel categories={secondCategories} />
      </div>

      {/* Most Popular Products - Server-side rendered */}
      <div className="max-w-[1920px] mx-auto">
        <Suspense fallback={<ProductSectionSkeleton title="Most Popular Products" />}>
          <Await resolve={popularProducts}>
            {(response) => {
              if (!response || !response?.products) {
                return <ProductSectionSkeleton title="Most Popular Products" />;
              }
              const formattedProducts = formatShopifyProducts(response.products);
              return (
                <ProductSection
                  title="Most Popular Products"
                  titleColor="primary"
                  products={formattedProducts}
                />
              );
            }}
          </Await>
        </Suspense>
      </div>

      {/* Shorts Promo Banner */}
      <PromoBanner
        title="The Shorts that Redefine Your Training"
        subtitle="Starting from"
        price={299}
        cta="Shop Now"
        images={[
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
          "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&q=80",
          "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300&q=80",
        ]}
      />

      {/* Deals Section */}
      <div className="max-w-[1920px] mx-auto">
        <DealsSection />
      </div>

      {/* Last Chance Products - Server-side rendered */}
      <div className="max-w-[1920px] mx-auto">
        <Suspense fallback={<ProductSectionSkeleton title="LOWEST PRICES!!" subtitle="Last Chance" />}>
          <Await resolve={lastChanceProducts}>
            {(response) => {
              if (!response || !response?.products) {
                return <ProductSectionSkeleton title="LOWEST PRICES!!" subtitle="Last Chance" />;
              }
              const formattedProducts = formatShopifyProducts(response.products);
              return (
                <ProductSection
                  title="LOWEST PRICES!!"
                  subtitle="Last Chance"
                  products={formattedProducts}
                />
              );
            }}
          </Await>
        </Suspense>
      </div>

      {/* Explore by Sports */}
      <div className="max-w-[1920px] mx-auto">
        <SportsCircles />
      </div>

      {/* Cycles Section - Server-side rendered */}
      <div className="max-w-[1920px] mx-auto">
        <Suspense fallback={<ProductSectionSkeleton title="PICK YOURS NOW!" subtitle="The perfect cycle is waiting" titleColor="primary" />}>
          <Await resolve={cycleProducts}>
            {(response) => {
              if (!response || !response?.products) {
                return <ProductSectionSkeleton title="PICK YOURS NOW!" subtitle="The perfect cycle is waiting" titleColor="primary" />;
              }
              const formattedProducts = formatShopifyProducts(response.products);
              return (
                <ProductSection
                  title="PICK YOURS NOW!"
                  subtitle="The perfect cycle is waiting"
                  products={formattedProducts}
                  titleColor="primary"
                />
              );
            }}
          </Await>
        </Suspense>
      </div>
    </div>
  );
}

// Loading skeleton component
function ProductSectionSkeleton({
  title,
  subtitle,
  titleColor = "default",
}: {
  title: string;
  subtitle?: string;
  titleColor?: "primary" | "default";
}) {
  return (
    <section className="py-6">
      <div className="px-4">
        <div className="mb-4">
          {subtitle && (
            <p className="text-primary text-sm font-medium">{subtitle}</p>
          )}
          <h2
            className={`text-lg md:text-xl font-bold ${titleColor === "primary" ? "text-primary" : "text-foreground"
              }`}
          >
            {title}
          </h2>
        </div>
        <div className="flex gap-4 overflow-x-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[260px] h-[400px] bg-secondary animate-pulse rounded-lg"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// GraphQL Queries
const HOMEPAGE_SEO_QUERY = `#graphql
  query HomepageSEO {
    shop {
      name
      description
    }
    collections(first: 8) {
      nodes {
        id
        title
        handle
      }
    }
  }
` as const;

const POPULAR_PRODUCTS_QUERY = `#graphql
  query PopularProducts($country: CountryCode, $language: LanguageCode, $first: Int!)
  @inContext(country: $country, language: $language) {
    products(first: $first, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

const SALE_PRODUCTS_QUERY = `#graphql
  query SaleProducts($country: CountryCode, $language: LanguageCode, $first: Int!)
  @inContext(country: $country, language: $language) {
    products(first: $first, sortKey: PRICE) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

const CYCLE_PRODUCTS_QUERY = `#graphql
  query CycleProducts($country: CountryCode, $language: LanguageCode, $first: Int!)
  @inContext(country: $country, language: $language) {
    products(first: $first) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;
