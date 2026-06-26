import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import MenuIcon from '@mui/icons-material/Menu';
import { setCurrentUser } from '../Redux/appSlice';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { filterProducts ,setProducts} from '../Redux/appSlice';
import ProductService from '../Services/ProductService';
import type { ProductTypes } from '../Types/Types';
import { IoIosBasket } from "react-icons/io";
import Badge from '@mui/material/Badge';
import { useSelector } from 'react-redux';
import type { RootState } from '../Redux/Store';
import { setDrawer } from '../Redux/appSlice';







  function Navbar() {

    const navigate = useNavigate();
    const dispacth=useDispatch();

    const {basket}=useSelector((state: RootState) => state.basket);
    const Logout = () => {
      localStorage.removeItem('currentUser');
      dispacth(setCurrentUser(null));
      navigate('/login');
      toast.success('Çıkış yapıldı');
    }
    
    const handleFilter = async (e:React.ChangeEvent<HTMLInputElement>) => {
     try {

       if(e.target.value){
        dispacth(filterProducts(e.target.value));
      }else{
        const response:ProductTypes[] = await ProductService.getAllProducts();
        dispacth(setProducts(response));
      }
      
     } catch (error) {
      toast.error('Bir hata oluştu');
      
     }
      
    }

    const openDrawer = () => {
      dispacth(setDrawer(true));
    }
     
  return (
    <div>
   
    <AppBar position="static" sx={{backgroundColor:'red'}}>
        <Toolbar>
          <IconButton
          onClick={() => navigate('/')}
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
              <MenuIcon />
            
          </IconButton>
          <Typography   onClick={() => navigate('/')} variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer' }}>
            GD Ticaret
          </Typography>

           <TextField
           onChange={(e:React.ChangeEvent<HTMLInputElement>) => handleFilter(e)}
            sx={{width:'400px',marginBottom:'30px',marginRight:'20px'}}
              id="searchInput"
              
              placeholder="Ara..."
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                     
                    </InputAdornment>
                  ),
                  style:{
                    color:'lightgray',
                    borderBottom:'1px solid lightgray'
                  }
                },
               
              }}
              variant="standard"
              
            />



          
      



          <Badge  badgeContent={basket.length} color="error" sx={{margin:'0px 10px',cursor:'pointer'}}>
            <IoIosBasket onClick={openDrawer}style={{fontSize:'24px',cursor:'pointer'}}/>
          </Badge>
          <Button  onClick={Logout} color="inherit">Çıkış Yap</Button>
        </Toolbar>
      </AppBar>
      </div>
  );
}



export default Navbar;