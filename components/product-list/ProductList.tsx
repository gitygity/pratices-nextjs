
import { ProductItem } from "@/lib/types"
import { getProductsByPage } from "@/server/dal"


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
                        <li className="flex flex-col border my-2" key={product.id}>
                            <span>{product.id}</span>
                            <span>{product.name}</span>
                            <span>{product.url}</span>
                            <span>{product.image}</span>
                        </li>
                    ))}
                </ul>

        </div>
    )

}