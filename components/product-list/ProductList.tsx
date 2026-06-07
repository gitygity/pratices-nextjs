
import { getProductsByPage } from "@/server/dal"
import ProductCard from "./ProductCard"


interface ProductListProps{
    pageNumber:number
    pageSize:number
}
export default async function ProductList({pageNumber,pageSize}:ProductListProps) {

    const {data:products} = await getProductsByPage(pageNumber,pageSize)


    return (
        <div className="bg-blue-200 w-full  ">

                <ul className="h-[70vh] overflow-auto">
                    {products.map((product) => (
                       <ProductCard key={product.id} product={product}/>
                    ))}
                </ul>

        </div>
    )

}