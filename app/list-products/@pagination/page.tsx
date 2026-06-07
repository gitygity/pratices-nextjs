import { ProductList } from "@/components/product-list";
import PaginationControls from "@/components/product-list/PaginationControls";
import { getProductsByPage } from "@/server/dal";
import { Suspense } from "react";

interface PaginationPageProps{
    searchParams:Promise<{page?:string}>
}

export default async function PaginationPage({searchParams}:PaginationPageProps){
    const {page:currentPage=1}=await searchParams
    const pageSize=10

    const {total} = await getProductsByPage(Number(currentPage), pageSize)


    return(
        <div className="bg-amber-200 w-full">
            <p>this is paginate page</p>
            <Suspense fallback={<div>...loading with suspense</div>}>
                    <ProductList pageNumber={+currentPage} pageSize={pageSize}/>
            </Suspense>
                <PaginationControls currentPage={Number(currentPage)} pageSize={pageSize} total={total}/>
        </div>
    )

}