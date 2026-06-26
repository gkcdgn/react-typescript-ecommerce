
import type { ProductTypes } from "../Types/Types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface BasketSliceType{
    basket:ProductTypes[],
    totalAmount:number
}

const initialState = {
    basket: [],
    totalAmount: 0
};


const basketSlice = createSlice({
    name: 'basket',
    initialState,
    reducers: {
        addProductToBasket: (state:BasketSliceType, action: PayloadAction<ProductTypes>) => {
            if(state.basket.length === 0){
                state.basket = [action.payload];
            }else{
                const findProduct=state.basket.find((product: ProductTypes) => product.id === action.payload.id);
                if(findProduct && findProduct.count && action.payload.count){
                    findProduct.count =findProduct.count + action.payload.count;

                    state.basket = [...state.basket.map((product: ProductTypes) => product.id === action.payload.id ? findProduct : product)];
                }else{
                    state.basket=[...state.basket, action.payload];
                }
            }

            localStorage.setItem('basket', JSON.stringify(state.basket));
           
        },
        removeFromBasket: (state:BasketSliceType, action: PayloadAction<number>) => {
            state.basket = [...state.basket.filter((item: ProductTypes) => item.id !== action.payload)];
            localStorage.setItem('basket', JSON.stringify(state.basket));
        },
        setBasket:(state:BasketSliceType,action:PayloadAction<ProductTypes[]>)=>{
            state.basket = action.payload;
            localStorage.setItem('basket', JSON.stringify(state.basket));
        },
        calculateTotalAmount:(state:BasketSliceType)=>{
           let totalAmount:number = 0;
           state.basket && state.basket.map((product: ProductTypes) => {
            if(product.price && product.count){
                totalAmount += product.price * product.count;
            }
           })
           state.totalAmount = totalAmount;
        }
    }
});

export const { addProductToBasket, removeFromBasket ,setBasket, calculateTotalAmount} = basketSlice.actions;
export default basketSlice.reducer;