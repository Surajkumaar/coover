import { Star, Heart } from "lucide-react";
import { Link } from "~/components/Link";
import { AddToCartButton } from "~/components/AddToCartButton";
import type { Product } from "@shopify/hydrogen/storefront-api-types";

interface ProductCardProps {
  product?: any;
  image?: string;
  brand?: string;
  name?: string;
  price?: number;
  originalPrice?: number;
  rating?: number;
  reviews?: string;
  badge?: "sale" | "online" | "pricedrop";
  handle?: string;
  variantId?: string;
  availableForSale?: boolean;
  loading?: any; // Add loading prop if passed by parent
  className?: string; // Add className prop
  onClick?: () => void; // Add onClick prop
  quickAdd?: boolean; // Add quickAdd prop
}

const ProductCard = ({
  product,
  image: propsImage,
  brand: propsBrand,
  name: propsName,
  price: propsPrice,
  originalPrice: propsOriginalPrice,
  rating: propsRating,
  reviews: propsReviews,
  badge: propsBadge,
  handle: propsHandle,
  variantId: propsVariantId,
  availableForSale: propsAvailableForSale = true,
  className,
  onClick,
  loading,
  quickAdd,
}: ProductCardProps) => {
  let image = propsImage;
  let brand = propsBrand;
  let name = propsName;
  let price = propsPrice;
  let originalPrice = propsOriginalPrice;
  let rating = propsRating || 4.5;
  let reviews = propsReviews || "120";
  let badge = propsBadge;
  let handle = propsHandle;
  let variantId = propsVariantId;
  let availableForSale = propsAvailableForSale;

  if (product) {
    const firstVariant = product.variants?.nodes?.[0];
    if (!firstVariant) return null;

    image = firstVariant.image?.url || product.featuredImage?.url || '';
    brand = product.vendor;
    name = product.title;
    price = parseFloat(firstVariant.price?.amount || '0');

    if (firstVariant.compareAtPrice) {
      originalPrice = parseFloat(firstVariant.compareAtPrice.amount);
    }

    handle = product.handle;
    variantId = firstVariant.id;
    availableForSale = firstVariant.availableForSale;

    if (originalPrice && originalPrice > price) {
      badge = 'sale';
    }
  }

  if (!name || typeof price === 'undefined') return null;

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const productUrl = handle ? `/products/${handle}` : '#';

  return (
    <div className={`group flex-shrink-0 w-[260px] bg-background rounded-lg overflow-hidden ${className || ''}`} onClick={onClick}>
      {/* Image Container */}
      <Link to={productUrl} className="block relative aspect-[3/4] bg-secondary overflow-hidden">
        <img
          src={image}
          alt={name}
          loading={loading}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badge */}
        {badge && (
          <span
            className={`absolute top-2 left-2 px-2 py-0.5 text-xs font-medium rounded ${badge === "sale"
              ? "bg-sale text-sale-foreground"
              : badge === "online"
                ? "bg-online text-foreground"
                : "bg-pricedrop text-sale-foreground"
              }`}
          >
            {badge === "sale" ? "Sale" : badge === "online" ? "Online exclusive" : "Price drop"}
          </span>
        )}

        {/* Rating & Wishlist */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
          <div className="flex items-center gap-1 bg-background/90 px-2 py-1 rounded">
            <Star className="w-3.5 h-3.5 fill-rating text-rating" />
            <span className="text-xs font-medium">{rating}</span>
            <span className="text-xs text-muted-foreground">| {reviews}</span>
          </div>
          <button className="w-8 h-8 bg-background/90 rounded-full flex items-center justify-center hover:bg-background transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>
      </Link>

      {/* Content */}
      <Link to={productUrl} className="block p-3">
        <p className="text-sm font-bold text-foreground">{brand}</p>
        <p className="text-sm text-muted-foreground truncate">{name}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-semibold">₹ {price.toLocaleString()}</span>
          {originalPrice && (
            <>
              <span className="text-sm text-muted-foreground line-through">
                ₹{originalPrice.toLocaleString()}
              </span>
              <span className="text-xs font-medium bg-sale text-sale-foreground px-1.5 py-0.5 rounded">
                {discount}% Off
              </span>
            </>
          )}
        </div>
      </Link>

      {/* Add to Cart */}
      <div className="px-3 pb-3">
        {variantId && availableForSale ? (
          <AddToCartButton
            lines={[{
              merchandiseId: variantId,
              quantity: 1,
            }]}
            variant="secondary"
            width="full"
            className="py-2 text-sm font-medium"
          >
            ADD TO CART
          </AddToCartButton>
        ) : (
          <button disabled className="w-full py-2 border border-border rounded bg-muted text-muted-foreground text-sm font-medium cursor-not-allowed">
            {availableForSale ? 'UNAVAILABLE' : 'OUT OF STOCK'}
          </button>
        )}
      </div>
    </div>
  );
};

export { ProductCard };
