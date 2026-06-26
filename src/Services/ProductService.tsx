
import axios from "axios";

import type { ProductTypes } from "../Types/Types";


class ProductService {

    baseURL = "https://fakestoreapi.com";

    getAllProducts() : Promise<ProductTypes[]> {
        return new Promise((resolve, reject) => {
            axios.get(`${this.baseURL}/products`)
                .then((response) => {
                    resolve(response.data);
                })
                .catch((error) => {
                    reject(error);
                });
        });
    }


    getProductById(id:number):Promise<ProductTypes>{
        return new Promise((resolve, reject) => {
            axios.get(`${this.baseURL}/products/${id}`)
                .then((response) => {
                    resolve(response.data);
                })
                .catch((error) => {
                    reject(error);
                });
        });

    }
}
export default new ProductService();