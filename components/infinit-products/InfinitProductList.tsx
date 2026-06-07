'use client'
import ProductCard from '../product-list/ProductCard';
import LoadMore from './LoadMore';
import { useCallback, useEffect, useState } from 'react';
import { loadMoreProducts } from '@/server/actions';
import { ProductListPaginatedResponse } from '@/lib/types';

interface InfinitProductListProps {

};

const PAGE_SIZE = 10;

function InfiniteProductList() {
    const [products, setProducts] = useState<ProductListPaginatedResponse | null>(null);
    const [page, setPage] = useState(1);

     const [isLoading, setIsLoading] = useState(false); // ← اضافه کن

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true); // ← شروع لود
            try {
                const res = await loadMoreProducts(page, PAGE_SIZE);
                const { data, ...remain } = res;
                setProducts(prev => ({
                    ...remain,
                    data: [...(prev?.data ?? []), ...data],
                }));
            } finally {
                setIsLoading(false); // ← پایان لود
            }
        };
        fetchData();
    }, [page]);

    const totalPages = Math.ceil((products?.total ?? 0) / PAGE_SIZE);

    const handleMore = useCallback(() => {
        if (page < totalPages) {
            setPage(p => p + 1);
        }
    }, [page, totalPages]);

    return (
        <div>
            {products?.data.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
             {isLoading && (
                <div className="bg-blue-500 w-full">
                    ...loading infinit start
                </div>
            )}
            <LoadMore showMore={page < totalPages} onLoadMore={handleMore} />
        </div>
    );
}


export default InfiniteProductList