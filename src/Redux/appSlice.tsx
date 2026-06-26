import { createSlice} from "@reduxjs/toolkit";
import type { UserTypes } from "../Types/Types";
import type { ProductTypes } from "../Types/Types";
import type { PayloadAction } from "@reduxjs/toolkit";



export interface AppSliceType{
    currentUser:UserTypes | null,
    loading:boolean,
    drawer:boolean,
    products:ProductTypes[]
}

const initialState:AppSliceType = {
    currentUser: null,
    loading:false,
    drawer:false,
    products: []
};

const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {
       setloading:(state:AppSliceType,action:PayloadAction<boolean>)=>{
        state.loading = action.payload;
       },
       setCurrentUser:(state:AppSliceType,action:PayloadAction<UserTypes | null>)=>{
        state.currentUser = action.payload;
       },
       setProducts:(state:AppSliceType,action:PayloadAction<ProductTypes[]>)=>{
        state.products = action.payload;
       },
       filterProducts:(state:AppSliceType,action:PayloadAction<string>)=>{
        const templist:ProductTypes[] = [];




        state.products.map((product:ProductTypes) => {
          if(product.title.toLowerCase().includes(action.payload.toLowerCase())){
            templist.push(product);
            console.log(product);
          }
        })
        state.products = [...templist];
       },
       setDrawer:(state:AppSliceType,action:PayloadAction<boolean>)=>{
        state.drawer = action.payload;
       },
       UpdateBalance:(state:AppSliceType,action:PayloadAction<UserTypes>)=>{
        const user:UserTypes={
            id:action.payload.id,
            username:action.payload.username,
            password:action.payload.password,
            balance:action.payload.balance
        }
        state.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(state.currentUser));
        

       }

    },
});

export const { setloading,setCurrentUser,setProducts,filterProducts,setDrawer ,UpdateBalance} = appSlice.actions;
export default appSlice.reducer;