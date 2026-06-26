import { useEffect, useState } from "react";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import CategoryService from "../Services/CategoryService";
import { useDispatch } from "react-redux";
import { setloading, setProducts } from "../Redux/appSlice";
import { toast } from "react-toastify";
import ProductService from "../Services/ProductService";
import type { ProductTypes } from "../Types/Types";


function Category() {

  const dispatch = useDispatch();
  const [categories, setCategories] = useState<string[]>();

  const getAllCategories = async() => {
    try {
      dispatch(setloading(true));
      const response:string[] = await CategoryService.getAllCategories();
      setCategories(response);
      
    } catch (error) {
      toast.error("Kategoriler yüklenirken bir hata oluştu");
      
    }finally{
      dispatch(setloading(false));
    }
   
  }
  
  useEffect(() => {
    getAllCategories();
    
  }, []);
  
  const handleCategoryChange = async (e:React.ChangeEvent<HTMLInputElement>, categoryName:string) => {


    console.log(e.target.checked);

   try {
     dispatch(setloading(true));
     if(e.target.checked) {
      const response:ProductTypes[] = await CategoryService.getProductsByCategoryName(categoryName);
      dispatch(setProducts(response));
      console.log(response);
      // Kategori eklendi
    } else {
      const response:ProductTypes[] = await ProductService.getAllProducts();
      dispatch(setProducts(response));
      console.log(response);
    }
    
   } catch (error) {
    toast.error("Kategori değişikliği sırasında bir hata oluştu");
    
   } finally {
    dispatch(setloading(false));
   }




   
  };
  
  return (
    <div style={{ marginTop: "60px", marginLeft: "20px" }}>
       <FormGroup >
      {
        categories && categories.map((category:string, index:number) => (
         
            <FormControlLabel key={index} control={<Checkbox onChange={(e:React.ChangeEvent<HTMLInputElement>) => handleCategoryChange(e, category)} />} label={category} />
          
        ))
      }
      </FormGroup>
      
    </div>
  )
}

export default Category;