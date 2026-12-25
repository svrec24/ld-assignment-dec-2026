
'use client';

import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts } from "../lib/products";
import RichProductGrid from "./RichProductGrid";
import { useEffect, useRef, useState } from "react";

const PAGE_SIZE = 8;

export default function ProductListingPage() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isPending,
    isError,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["products"],
    queryFn: async ({ pageParam }) => {
      const products = await fetchProducts();
      const start = pageParam * PAGE_SIZE;
      const page = products.slice(start, start + PAGE_SIZE);

      return {
        products: page,
        nextPage:
          start + page.length < products.length ? pageParam + 1 : undefined,
      };
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasNextPage || isFetching) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        fetchNextPage();
      }
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetching]);

  const products = data?.pages.flatMap((page) => page.products) ?? [];
  const categories = [...new Set(products.map((product) => product.category))];
  const [category, setCategory] = useState("all");

  const filtered =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);
  
  return (
    <main className="flex w-full flex-col">
      <div className="filter m-4 flex w-full border border-dotted border-zinc-400 px-4 py-3">
        <select className="rounded border border-solid border-zinc-400 bg-white px-3 py-2 text-zinc-900" onChange={e => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {isPending && (
        <p className="px-4 py-12 text-center text-zinc-600" role="status">
          Loading products...
        </p>
      )}

      {isError && (
        <div className="mx-4 my-12 rounded border border-dashed border-red-300 px-4 py-8 text-center">
          <p className="text-red-700">
            {error instanceof Error
              ? error.message
              : "Failed to load products."}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded border border-zinc-400 px-4 py-2"
          >
            Try again
          </button>
        </div>
      )}

      {!isPending && !isError && !hasNextPage && filtered.length === 0 && (
        <p className="px-4 py-12 text-center text-zinc-600" role="status">
          No products found.
        </p>
      )}

      {!isPending && !isError && filtered.length > 0 && (
        <RichProductGrid products={filtered} />
      )}

      {isFetchingNextPage && (
        <p className="py-6 text-center text-zinc-600" role="status">
          Loading more products...
        </p>
      )}
      <div ref={sentinelRef} className="h-px" aria-hidden="true" />
    </main>
  );
}
