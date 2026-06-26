import { useDispatch } from "react-redux";
import { useEffect } from "react";
import type { ProductTypes, UserTypes } from "../Types/Types";
import { setCurrentUser, setProducts } from "../Redux/appSlice";
import ProductService from "../Services/ProductService";
import { setloading } from "../Redux/appSlice";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import type { RootState } from "../Redux/Store";
import ProductCard from "../Components/ProductCard";
import Category from "../Components/Category";
import Container from '@mui/material/Container';











export default function HomePage() {

  const dispatch = useDispatch();
  console.log("HomePage çalıştı");

  const products = useSelector((state: RootState) => state.app.products);
  useEffect(() => {
    const result = localStorage.getItem("currentUser");
    if (result) {
      const currentUser: UserTypes = JSON.parse(result) as UserTypes
      dispatch(setCurrentUser(currentUser));
    }

  }, []);

  const getAllProducts = async () => {
    try {
      dispatch(setloading(true));
      const response: ProductTypes[] = await ProductService.getAllProducts();
      if (response) {
        dispatch(setProducts(response));
      }
    } catch (error) {
      toast.error("Ürünler yüklenirken bir hata oluştu");

    } finally {
      dispatch(setloading(false));


    }

  }

  useEffect(() => {
    getAllProducts();
  }, []);


  return (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start' , justifyContent: 'center'}}>
      <Category />

      <Container maxWidth="xl">

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
          {
            products && products.map((product: ProductTypes, index: number) => (
              <ProductCard key={index} product={product} />
            ))
          }
        </div>

      </Container>


    </div>
  )
}
