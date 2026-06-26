import axios from "axios";
import type { AxiosResponse } from "axios";
import type { ProductTypes } from "../Types/Types";







class CategoryService {
     BaseUrl='https://fakestoreapi.com'
    getAllCategories() :Promise<string[]> {
        return new Promise((resolve:any, reject:any) => {
           axios.get(`${this.BaseUrl}/products/categories`)
           .then((response:AxiosResponse<any,any>) => {
            resolve(response.data);
           })
           .catch((error:any) => {
            reject(error);
           });
        });
        
    }

 getProductsByCategoryName(categoryName:string) :Promise<ProductTypes[]> {
        return new Promise((resolve:any, reject:any) => {
           axios.get(`${this.BaseUrl}/products/category/${categoryName}`)
           .then((response:AxiosResponse<any,any>) => {
            resolve(response.data);
           })
           .catch((error:any) => {
            reject(error);
           });
        });
        
    }



}


export default new CategoryService();
