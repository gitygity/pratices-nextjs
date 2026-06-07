'use server'

import { PRODUCTS } from "@/lib/constants"
import { ProductItem } from "@/lib/types"

export async function getProducts(): Promise<ProductItem[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            return resolve(PRODUCTS)
        }, 2000)

    }
    )
}

export async function getProductsBySearch(phrase: string): Promise<ProductItem[]> {
    let filterd = PRODUCTS.filter((item) => item.name.includes(phrase))

    return new Promise((resolve) => {
        setTimeout(() => {
            if(!phrase) return resolve(PRODUCTS)
            else return resolve(filterd)
        }, 2000)

    } )
}