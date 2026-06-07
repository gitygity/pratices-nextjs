import { ProductItem } from '@/lib/types';

interface ProductCardProps {
  product:ProductItem
};

function ProductCard({product}: ProductCardProps) {
  return (
    <li className="flex flex-col border my-2" key={product.id}>
                            <span>{product.id}</span>
                            <span>{product.name}</span>
                            <span>{product.url}</span>
                            <span>{product.image}</span>
                        </li>
  );
};

export default ProductCard;
