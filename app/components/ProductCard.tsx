import Image from "next/image";

type ProductCardProps = {
  image: string;
  title: string;
  price: number;
  rating: {
    rate: number;
    count: number;
  };
};

export default function ProductCard({
  image,
  title,
  price,
  rating,
}: ProductCardProps) {
  return (
    <article className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_12px_35px_rgba(24,24,27,0.08)]">
      <div className="relative h-72 bg-zinc-50">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 360px"
          className="object-contain p-8"
        />
      </div>

      <div className="p-6">
        <h1 className="text-xl font-semibold leading-7 text-zinc-950">{title}</h1>

        <div className="mt-3 flex items-center gap-2 text-sm">
          <span
            className="text-lg leading-none text-amber-400"
            role="img"
            aria-label={`${rating.rate} out of 5 stars`}
          >
            ★
          </span>
          <span className="font-medium text-zinc-900">{rating.rate}</span>
          <span className="text-zinc-500">({rating.count} reviews)</span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-2xl font-bold text-zinc-950">
            ${price.toFixed(2)}
          </p>
          <button
            type="button"
            className="rounded-lg bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
