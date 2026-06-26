
import { Routes, Route } from 'react-router-dom'
import HomePage from '../Pages/HomePage'
import LoginPage from '../Pages/LoginPage'
import RegisterPage from '../Pages/RegisterPage'
import ProductDetail from '../Pages/ProductDetail'


export default function RouterConfig() {
  return (
    <div>
       
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/LoginPage' element={<LoginPage />} />
                <Route path='/RegisterPage' element={<RegisterPage />} />
                <Route path='/ProductDetail/:id' element={<ProductDetail />} />
                
                
            </Routes>
        
      
    </div>
  )
}
