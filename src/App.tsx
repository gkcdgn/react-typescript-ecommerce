

import './App.css'
import Spinner from './Components/Spinner'
import RouterConfig from './Config/RouterConfig'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './Components/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './Redux/Store'
import ProductService from './Services/ProductService'
import type { ProductTypes, UserTypes } from './Types/Types'
import { setCurrentUser, setProducts } from './Redux/appSlice'
import { useEffect } from 'react'
import { setBasket } from './Redux/basketSlice'
import BasketDetails from './Components/BasketDetails'



function App() {
  const {currentUser} = useSelector((state: RootState) => state.app);

   console.log("currentUser:", currentUser);
   const dispatch = useDispatch();

   const getAllProducts=async()=>{
    const products:ProductTypes[] = await ProductService.getAllProducts();
     dispatch(setProducts(products));
    
   }

   useEffect(()=>{
    getAllProducts();
   },[]);


   useEffect(()=>{
    const currentUserString = localStorage.getItem('currentUser');
    if(currentUserString){
      const currentUser:UserTypes = JSON.parse(currentUserString);
      dispatch(setCurrentUser(currentUser));
      console.log("currentUser:", currentUser);
    }
   
   },[]);


   useEffect(()=>{
    const basketString = localStorage.getItem('basket');
    if(basketString){
      const basket:ProductTypes[] = JSON.parse(basketString) as ProductTypes[];
      dispatch(setBasket(basket));
      console.log("basket:", basket);
    }
   
   },[]);

  

  return (
    <>
      {currentUser && <Navbar />}
      <RouterConfig />
      <ToastContainer autoClose={3000} style={{fontSize:'13px'}}/>
      <Spinner />
      <BasketDetails />
    </>
  )
}

export default App
