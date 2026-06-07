import { PRODUCTS } from "@/lib/constants"
import { ProductListPaginatedResponse } from "@/lib/types"

import { cache } from "react"

export const getProductsByPage = cache(async (pageNumber: number, pageSize: number = 10): Promise<ProductListPaginatedResponse> => {
    const temp = PRODUCTS.slice((pageNumber - 1) * pageSize, pageNumber * pageSize)
    const resFinal = {
        data: temp,
        next: pageNumber + 1,
        prev: (pageNumber - 1) <= 0 ? 1 : pageNumber - 1,
        total: PRODUCTS.length
    }
    return new Promise((resolve) => {
        setTimeout(() => {
            return resolve(resFinal)
        }, 2000)
    })
})