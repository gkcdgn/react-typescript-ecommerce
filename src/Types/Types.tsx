export interface UserTypes {
    id:string,
    username:string,
    password:string,
    balance:number
}


export interface ProductTypes {
    id:number,
    title:string,
    price:number,
    description:string,
    category:string,
    image:string,
    count ?:number,
    rating:Rating
    
}


interface Rating {
    rate:number,
    count:number
}
