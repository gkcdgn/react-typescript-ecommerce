
import { useParams } from 'react-router-dom'
import Container from '@mui/material/Container';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setloading } from '../Redux/appSlice';
import { toast } from 'react-toastify';
import ProductService from '../Services/ProductService';
import type { ProductTypes } from '../Types/Types';
import { useState } from 'react';
import Button from '@mui/material/Button';
import { addProductToBasket } from '../Redux/basketSlice';



function ProductDetail() {

    const {id} =useParams();
    const dispatch=useDispatch();

    const [product, setProduct] = useState<ProductTypes | null>(null);

    const [count, setCount] = useState<number>(0);

    const getProductById= async(id:number)=>{

      try {
        dispatch(setloading(true))
        const product:ProductTypes=await ProductService.getProductById(id);
        setProduct(product)
        
      } catch (error) {
        toast.error("Ürün detay yüklenemiyor")
        
      }
      finally{
        dispatch(setloading(false))

      }


    }

    useEffect(()=>{
      getProductById(Number(id));
      


    },[])

   
   const addBasket = () => {
    if(product){
      const payload:ProductTypes={
       ...product,
       count: count
    }
     dispatch(addProductToBasket(payload))
     toast.success('Ürün sepete eklendi')

    }
    

  
   
   }



  return (
    <div>
      <Container maxWidth="lg">

        {
          product && (
            <div style={{ display: 'flex',flexDirection:'row',alignItems:'flex-start',justifyContent:'flex-start', marginTop:'20px'}}>

              <div>
              <img src={product.image} width={400} height={400}  />
            </div>
            <div style={{ marginLeft:'60px',marginTop:'60px'}}>
              <div style={{ fontSize:'24px',fontFamily:'Arial, Helvetica, sans-serif', fontWeight:'bold'}}>{product.title}</div>
              <div style={{ fontSize:'18px',fontFamily:'Arial, Helvetica, sans-serif',marginTop:'25px',height:'150px',overflow:'hidden'}}>{product.description}</div>
              <div style={{ fontSize:'20px',fontFamily:'Arial, Helvetica, sans-serif',marginTop:'25px',fontWeight:'bold'}}>{product.price} TL</div>

              <div >
                <span onClick={() => setCount(count + 1)} style={{ fontSize:'20px',marginRight:'25px',fontWeight:'bold',cursor:'pointer'}}>+</span>
                <span style={{fontSize:'20px',fontWeight:'bold',cursor:'pointer'}}>{count}</span>
                <span onClick={() => setCount(count - 1)} style={{fontSize:'20px',marginLeft:'25px',fontWeight:'bold',cursor:'pointer'}}>-</span>
              </div>

              <Button  onClick={addBasket} variant="contained" color="primary" style={{ marginTop:'25px' }}>
                Sepete Ekle
              </Button>

            </div>

            </div>
            
          )
        }



      </Container>



    </div>
  )
}

export default ProductDetail