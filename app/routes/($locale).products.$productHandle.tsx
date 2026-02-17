import { useState, Suspense } from 'react';
import { Disclosure } from '@headlessui/react';
import {
  defer,
  type MetaArgs,
  type LoaderFunctionArgs,
} from '@shopify/remix-oxygen';
import { useLoaderData, Await, Link } from '@remix-run/react';
import {
  getSeoMeta,
  Money,
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
  getProductOptions,
  type MappedProductOptions,
  CartForm,
} from '@shopify/hydrogen';
import invariant from 'tiny-invariant';
import clsx from 'clsx';
import { Star, Heart, ChevronRight, Truck, Store, Package, ChevronDown } from 'lucide-react';

import type { ProductFragment } from 'storefrontapi.generated';
import { AddToCartButton } from '~/components/AddToCartButton';
import { Skeleton } from '~/components/Skeleton';
import { seoPayload } from '~/lib/seo.server';
import type { Storefront } from '~/lib/type';
import { routeHeaders } from '~/data/cache';
import { MEDIA_FRAGMENT, PRODUCT_CARD_FRAGMENT } from '~/data/fragments';

export const headers = routeHeaders;

export async function loader(args: LoaderFunctionArgs) {
  const { productHandle } = args.params;
  invariant(productHandle, 'Missing productHandle param, check route filename');

  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);

  return defer({ ...deferredData, ...criticalData });
}

async function loadCriticalData({
  params,
  request,
  context,
}: LoaderFunctionArgs) {
  const { productHandle } = params;
  invariant(productHandle, 'Missing productHandle param, check route filename');

  const selectedOptions = getSelectedProductOptions(request);

  const [{ shop, product }] = await Promise.all([
    context.storefront.query(PRODUCT_QUERY, {
      variables: {
        handle: productHandle,
        selectedOptions,
        country: context.storefront.i18n.country,
        language: context.storefront.i18n.language,
      },
    }),
  ]);

  if (!product?.id) {
    throw new Response('product', { status: 404 });
  }

  const recommended = getRecommendedProducts(context.storefront, product.id);
  const selectedVariant = product.selectedOrFirstAvailableVariant ?? {};
  const variants = getAdjacentAndFirstAvailableVariants(product);

  const seo = seoPayload.product({
    product: { ...product, variants },
    selectedVariant,
    url: request.url,
  });

  return {
    product,
    variants,
    shop,
    storeDomain: shop.primaryDomain.url,
    recommended,
    seo,
  };
}

function loadDeferredData(args: LoaderFunctionArgs) {
  return {};
}

export const meta = ({ matches }: MetaArgs<typeof loader>) => {
  return getSeoMeta(...matches.map((match) => (match.data as any).seo));
};

export default function Product() {
  const { product, shop, recommended, variants, storeDomain } =
    useLoaderData<typeof loader>();
  const { media, title, vendor, descriptionHtml, handle } = product;

  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    variants,
  );

  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  // Mock rating data (replace with actual data from metafields or reviews API)
  const rating = 4.8;
  const reviewCount = 9554;

  return (
    <>
      <div className="max-w-[1400px] mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
          <Link to="/" className="hover:text-blue-600">SPORTS CLOTHING</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/collections/jackets" className="hover:text-blue-600">Jackets</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/collections/running-jackets" className="hover:text-blue-600">Running Jackets</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-blue-600 font-medium">{title}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-2">
            {media.nodes.slice(0, 6).map((mediaItem: any, index: number) => (
              <div key={mediaItem.id} className="relative aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                {mediaItem.image && (
                  <img
                    src={mediaItem.image.url}
                    alt={mediaItem.image.altText || `Product image ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            {/* Brand */}
            {vendor && (
              <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {vendor.toUpperCase()}
              </div>
            )}

            {/* Title */}
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              {title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-blue-600 text-blue-600" />
                <span className="font-semibold text-gray-900 dark:text-white">{rating}</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">| {reviewCount.toLocaleString()} Reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                <Money withoutTrailingZeros data={selectedVariant?.price!} />
              </div>
              {selectedVariant?.compareAtPrice && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">MRP</span>
                  <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                    <Money withoutTrailingZeros data={selectedVariant.compareAtPrice} />
                  </span>
                </div>
              )}
            </div>

            {/* Product Form */}
            <ProductForm
              productOptions={productOptions}
              selectedVariant={selectedVariant}
              storeDomain={storeDomain}
            />

            {/* Delivery & Services */}
            <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-bold text-sm mb-4">DELIVERY & SERVICES</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-gray-600 dark:text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium">Home Delivery by <span className="font-bold">12th Feb 2026</span></div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Order within <span className="text-green-600 font-semibold">20hrs 57mins</span></div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Store className="w-5 h-5 text-gray-600 dark:text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium"><span className="font-bold">FREE</span> pickup in Store Available</div>
                    <Link to="#" className="text-xs text-blue-600 hover:underline">View nearest stores</Link>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-gray-600 dark:text-gray-400 mt-0.5" />
                  <div className="text-sm">Pay on Delivery available *</div>
                </div>
              </div>
            </div>

            {/* Seller Details */}
            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-bold text-sm mb-3">SELLER DETAILS</h3>
              <div className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Sold and Fulfilled by : </span>
                <span className="font-semibold">Decathlon Sports India Pvt Ltd</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Package className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">14 Days Return</span>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Your Kit */}
        <CompleteYourKit recommended={recommended} currentProduct={product} />

        {/* Product Details Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <ProductDetailSection title="PRODUCT DETAILS" content={descriptionHtml} />
          <ProductDetailSection title="PRODUCT SPECIFICATIONS" content="<p>Material specifications and technical details...</p>" />
          <ProductDetailSection title="TECHNICAL INFORMATION" content="<p>Care instructions and technical info...</p>" />
        </div>

        <div className="mb-12">
          <ProductDetailSection title="MATERIAL & CARE" content="<p>Washing and care instructions...</p>" />
        </div>

        {/* Reviews Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">REVIEWS</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Rating Summary */}
            <div className="text-center">
              <div className="text-6xl font-bold mb-2">{rating}</div>
              <div className="flex justify-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-gray-900 dark:fill-white text-gray-900 dark:text-white" />
                ))}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{reviewCount.toLocaleString()} Reviews</div>
            </div>

            {/* Rating Breakdown */}
            <div className="lg:col-span-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div key={stars} className="flex items-center gap-3 mb-2">
                  <span className="text-sm w-4">{stars}</span>
                  <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gray-900 dark:bg-white"
                      style={{ width: stars === 5 ? '85%' : stars === 4 ? '10%' : '5%' }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-16 text-right">
                    {stars === 5 ? '8229' : stars === 4 ? '1075' : '250'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="space-y-6">
            <ReviewCard
              rating={5}
              title="Perfect fit"
              comment="Great top keeps me warm and dry during the running in the horrible weather."
              author="adam"
              verified={true}
              timeAgo="2 weeks ago"
              location="United Kingdom"
            />
            <ReviewCard
              rating={5}
              title="This is one of the most comfor..."
              comment="This is one of the most comfortable base layers I have ever run with."
              author="Jon V"
              verified={true}
              timeAgo="3 weeks ago"
              location="United Kingdom"
            />
          </div>

          <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            VIEW ALL REVIEWS ({reviewCount.toLocaleString()})
          </button>
        </div>

        {/* Similar Products */}
        <Suspense fallback={<Skeleton className="h-64" />}>
          <Await
            errorElement="There was a problem loading similar products"
            resolve={recommended}
          >
            {(products) => (
              <div>
                <h2 className="text-2xl font-bold mb-6">Similar Products</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {products?.nodes?.slice(0, 5).map((product: any) => (
                    <Link key={product.id} to={`/products/${product.handle}`} className="group">
                      <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-2">
                        {product.featuredImage && (
                          <img
                            src={product.featuredImage.url}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                      </div>
                      <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </Await>
        </Suspense>
      </div>

      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </>
  );
}

function ProductForm({
  productOptions,
  selectedVariant,
  storeDomain,
}: {
  productOptions: MappedProductOptions[];
  selectedVariant: ProductFragment['selectedOrFirstAvailableVariant'];
  storeDomain: string;
}) {
  const [sizeType, setSizeType] = useState<'uk' | 'brand'>('uk');
  const isOutOfStock = !selectedVariant?.availableForSale;

  return (
    <div className="space-y-6">
      {productOptions.map((option) => (
        <div key={option.name}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm">{option.name.toUpperCase()} OPTIONS</h3>
            {option.name.toLowerCase() === 'size' && (
              <div className="flex gap-2">
                <button
                  onClick={() => setSizeType('uk')}
                  className={clsx(
                    'text-xs px-3 py-1 rounded',
                    sizeType === 'uk' ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'bg-gray-200 dark:bg-gray-700'
                  )}
                >
                  UK SIZE
                </button>
                <button
                  onClick={() => setSizeType('brand')}
                  className={clsx(
                    'text-xs px-3 py-1 rounded',
                    sizeType === 'brand' ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'bg-gray-200 dark:bg-gray-700'
                  )}
                >
                  BRAND SIZE
                </button>
              </div>
            )}
          </div>

          {option.name.toLowerCase() === 'color' ? (
            <div className="flex flex-wrap gap-3">
              {option.optionValues.map(({ name, variantUriQuery, handle, selected, available, swatch }) => (
                <Link
                  key={name}
                  to={`/products/${handle}?${variantUriQuery}`}
                  className={clsx(
                    'relative w-16 h-20 border-2 rounded-lg overflow-hidden transition-all',
                    selected ? 'border-blue-600' : 'border-gray-300 dark:border-gray-600',
                    !available && 'opacity-50'
                  )}
                >
                  {swatch?.image?.previewImage?.url ? (
                    <img src={swatch.image.previewImage.url} alt={name} className="w-full h-full object-cover" />
                  ) : swatch?.color ? (
                    <div className="w-full h-full" style={{ backgroundColor: swatch.color }}></div>
                  ) : (
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700"></div>
                  )}
                </Link>
              ))}
            </div>
          ) : option.name.toLowerCase() === 'size' ? (
            <div className="flex flex-wrap gap-2">
              {option.optionValues.map(({ name, variantUriQuery, handle, selected, available }) => (
                <Link
                  key={name}
                  to={`/products/${handle}?${variantUriQuery}`}
                  className={clsx(
                    'px-4 py-2 border rounded-lg font-medium transition-all',
                    selected
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400',
                    !available && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  {name}
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {option.optionValues.map(({ name, variantUriQuery, handle, selected, available }) => (
                <Link
                  key={name}
                  to={`/products/${handle}?${variantUriQuery}`}
                  className={clsx(
                    'px-4 py-2 border rounded-lg transition-all',
                    selected ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600',
                    !available && 'opacity-50'
                  )}
                >
                  {name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Action Buttons */}
      <div className="flex gap-3">
        {isOutOfStock ? (
          <button disabled className="flex-1 bg-gray-300 dark:bg-gray-700 text-gray-500 py-3 rounded-lg font-semibold">
            Sold Out
          </button>
        ) : (
          <AddToCartButton
            lines={[
              {
                merchandiseId: selectedVariant?.id!,
                quantity: 1,
              },
            ]}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            ADD TO CART
          </AddToCartButton>
        )}
        <button className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          <Heart className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function ProductDetailSection({ title, content }: { title: string; content?: string }) {
  return (
    <Disclosure>
      {({ open }) => (
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <Disclosure.Button className="w-full px-4 py-3 flex items-center justify-between font-bold text-sm text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <span>{title}</span>
            <ChevronDown className={clsx('w-5 h-5 transition-transform', open && 'rotate-180')} />
          </Disclosure.Button>
          <Disclosure.Panel className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
            <div
              className="prose prose-sm dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: content || '<p>No details available</p>' }}
            />
          </Disclosure.Panel>
        </div>
      )}
    </Disclosure>
  );
}

function CompleteYourKit({ recommended, currentProduct }: { recommended: any; currentProduct: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: boolean }>({});
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: any }>({});

  return (
    <Suspense fallback={<div className="mb-12"><Skeleton className="h-48" /></div>}>
      <Await resolve={recommended}>
        {(products) => {
          const bundleProducts = products?.nodes?.slice(0, 3) || [];

          const toggleItem = (productId: string) => {
            setSelectedItems(prev => ({
              ...prev,
              [productId]: !prev[productId]
            }));
          };

          const calculateTotal = () => {
            let total = 0;
            let originalTotal = 0;

            bundleProducts.forEach((product: any) => {
              if (selectedItems[product.id]) {
                const variant = product.variants?.nodes?.[0];
                if (variant) {
                  total += parseFloat(variant.price?.amount || 0);
                  originalTotal += parseFloat(variant.compareAtPrice?.amount || variant.price?.amount || 0);
                }
              }
            });

            return { total, originalTotal };
          };

          const { total, originalTotal } = calculateTotal();

          return (
            <div className="mb-12">
              <h2 className="text-xl font-bold mb-6">COMPLETE YOUR KIT</h2>

              {/* Preview */}
              <div className="flex items-center gap-4 overflow-x-auto pb-4 mb-4">
                {bundleProducts.map((product: any, index: number) => (
                  <>
                    <div key={product.id} className="flex-shrink-0 w-40 h-40 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      {product.featuredImage?.url && (
                        <img src={product.featuredImage.url} alt={product.title} className="w-full h-full object-cover" />
                      )}
                    </div>
                    {index < bundleProducts.length - 1 && (
                      <div className="flex-shrink-0 text-2xl font-bold text-gray-400">+</div>
                    )}
                  </>
                ))}
              </div>

              <button
                onClick={() => setIsOpen(true)}
                className="w-full md:w-auto px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              >
                SELECT ITEMS
              </button>

              {/* Drawer */}
              {isOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                  <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)}></div>
                  <div className="relative w-full max-w-2xl bg-white dark:bg-gray-900 h-full overflow-y-auto">
                    <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between z-10">
                      <h2 className="text-xl font-bold">SELECT YOUR CHOICE</h2>
                      <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="p-4 space-y-6">
                      {bundleProducts.map((product: any) => {
                        const variant = product.variants?.nodes?.[0];
                        const isSelected = selectedItems[product.id];

                        return (
                          <div key={product.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                            <div className="flex gap-4 mb-4">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleItem(product.id)}
                                className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                              />
                              <div className="flex-shrink-0 w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                                {product.featuredImage?.url && (
                                  <img src={product.featuredImage.url} alt={product.title} className="w-full h-full object-cover" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                                  {product.vendor?.toUpperCase() || 'KALENJI'}
                                </div>
                                <h3 className="font-bold text-sm mb-2 line-clamp-2">{product.title}</h3>
                                <div className="flex items-center gap-2">
                                  <span className="text-lg font-bold">
                                    <Money withoutTrailingZeros data={variant?.price} />
                                  </span>
                                  {variant?.compareAtPrice && (
                                    <>
                                      <span className="text-xs text-gray-500">MRP</span>
                                      <span className="text-sm text-gray-500 line-through">
                                        <Money withoutTrailingZeros data={variant.compareAtPrice} />
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            {isSelected && (
                              <div className="ml-9 space-y-4">
                                {/* Color Options - Mock data */}
                                <div>
                                  <h4 className="font-bold text-sm mb-2">COLOUR OPTIONS</h4>
                                  <div className="flex gap-2">
                                    {[1, 2, 3, 4].map((i) => (
                                      <div key={i} className="w-12 h-16 border-2 border-gray-300 dark:border-gray-600 rounded overflow-hidden">
                                        <div className="w-full h-full bg-gray-200 dark:bg-gray-700"></div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Size Selection */}
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold text-sm">SELECT SIZE</h4>
                                    <div className="flex gap-2">
                                      <button className="text-xs px-2 py-1 bg-gray-900 text-white dark:bg-white dark:text-gray-900 rounded">
                                        UK SIZE
                                      </button>
                                      <button className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded">
                                        BRAND SIZE
                                      </button>
                                    </div>
                                  </div>
                                  <div className="flex gap-2">
                                    {['S', 'M', 'L', 'XL', '2XL'].map((size) => (
                                      <button
                                        key={size}
                                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded hover:border-blue-600 transition-colors"
                                      >
                                        {size}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer */}
                    <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">Total Price: </span>
                          <span className="text-2xl font-bold">₹ {total.toFixed(0)}</span>
                          {originalTotal > total && (
                            <span className="text-sm text-gray-500 line-through ml-2">₹ {originalTotal.toFixed(0)}</span>
                          )}
                        </div>
                      </div>
                      <CartForm
                        route="/cart"
                        action={CartForm.ACTIONS.LinesAdd}
                        inputs={{
                          lines: bundleProducts
                            .filter((product: any) => selectedItems[product.id])
                            .map((product: any) => ({
                              merchandiseId: product.variants?.nodes?.[0]?.id,
                              quantity: 1,
                            }))
                            .filter((line: any) => line.merchandiseId),
                        }}
                      >
                        <button
                          type="submit"
                          disabled={Object.values(selectedItems).filter(Boolean).length === 0}
                          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                          onClick={() => {
                            // Close drawer after adding to cart
                            setTimeout(() => setIsOpen(false), 500);
                          }}
                        >
                          ADD SELECTED ITEMS TO CART
                        </button>
                      </CartForm>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        }}
      </Await>
    </Suspense>
  );
}

function ReviewCard({
  rating,
  title,
  comment,
  author,
  verified,
  timeAgo,
  location,
}: {
  rating: number;
  title: string;
  comment: string;
  author: string;
  verified: boolean;
  timeAgo: string;
  location: string;
}) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
      <div className="flex items-center gap-1 mb-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={clsx(
              'w-4 h-4',
              star <= rating ? 'fill-gray-900 dark:fill-white text-gray-900 dark:text-white' : 'text-gray-300 dark:text-gray-600'
            )}
          />
        ))}
      </div>
      <h4 className="font-bold mb-2">{title}</h4>
      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{comment}</p>
      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
        <span className="font-semibold">{author}</span>
        {verified && <span className="text-green-600">✓ Verified Purchase</span>}
        <span>|</span>
        <span>{timeAgo}</span>
        <span>|</span>
        <span>{location}</span>
      </div>
    </div>
  );
}

// GraphQL Fragments and Queries
const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    id
    availableForSale
    selectedOptions {
      name
      value
    }
    image {
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    compareAtPrice {
      amount
      currencyCode
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
  }
`;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
    media(first: 7) {
      nodes {
        ...Media
      }
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $language: LanguageCode
    $handle: String!
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
    shop {
      name
      primaryDomain {
        url
      }
      shippingPolicy {
        body
        handle
      }
      refundPolicy {
        body
        handle
      }
    }
  }
  ${MEDIA_FRAGMENT}
  ${PRODUCT_FRAGMENT}
` as const;

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  query productRecommendations(
    $productId: ID!
    $count: Int
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    recommended: productRecommendations(productId: $productId) {
      ...ProductCard
    }
    additional: products(first: $count, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

async function getRecommendedProducts(
  storefront: Storefront,
  productId: string,
) {
  const products = await storefront.query(RECOMMENDED_PRODUCTS_QUERY, {
    variables: { productId, count: 12 },
  });

  invariant(products, 'No data returned from Shopify API');

  const mergedProducts = (products.recommended ?? [])
    .concat(products.additional.nodes)
    .filter(
      (value, index, array) =>
        array.findIndex((value2) => value2.id === value.id) === index,
    );

  const originalProduct = mergedProducts.findIndex(
    (item) => item.id === productId,
  );

  mergedProducts.splice(originalProduct, 1);

  return { nodes: mergedProducts };
}
