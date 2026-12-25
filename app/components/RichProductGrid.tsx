import type { Product } from "../lib/products";
import ProductCard from "./ProductCard";
import PromotionalBanner from "./PromotionalBanner";

type RichProductGridProps = {
  products?: Product[];
};

type RichContentType = "promotional-banner";

const richContentConfig: {
  type: RichContentType;
  afterRows: number;
} = {
  type: "promotional-banner",
  afterRows: 2,
};

function RichContent({
  type,
  afterRows,
}: {
  type: RichContentType;
  afterRows: number;
}) {
  switch (type) {
    case "promotional-banner":
      return <PromotionalBanner afterRows={afterRows} />;
  }
}

export default function RichProductGrid({
  products = [],
}: RichProductGridProps) {
  return (
    <div className="grid w-full grid-cols-1 justify-items-center gap-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          image={product.image}
          title={product.title}
          price={product.price}
          rating={product.rating}
        />
      ))}
      {products.length > 0 && (
        <RichContent
          type={richContentConfig.type}
          afterRows={richContentConfig.afterRows}
        />
      )}
    </div>
  );
}
