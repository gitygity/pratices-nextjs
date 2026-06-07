export interface ProductItem{
    name:string,
    image:string,
    id:string,
    url:string,
}

export interface ProductListPaginatedResponse{
     data: ProductItem[], next: number, prev: number,total:number
    
}


export enum StatusEnum {
    DONE = 1,
    INPROGRESS,
    DELETED,
    TODO,
    
}

export interface TaskType {
    title: string,
    status: StatusEnum,
    id: string
}