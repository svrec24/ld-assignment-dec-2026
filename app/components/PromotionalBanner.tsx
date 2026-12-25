type PromotionalBannerProps = {
  afterRows: number;
};

export default function PromotionalBanner({
  afterRows,
}: PromotionalBannerProps) {
  return (
    <section style={{gridRowStart: afterRows + 1}} className="col-span-full m-4 border border-dotted border-zinc-400 px-4 py-3 w-full">
      Free shipping on orders over $50
    </section>
  );
}
