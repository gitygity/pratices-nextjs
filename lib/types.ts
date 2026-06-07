export interface ProductItem{
    name:string,
    image:string,
    id:string,
    url:string,
}

export interface ProductListPaginatedResponse{
     data: ProductItem[], next: number, prev: number,total:number
    
}