import type { ProductTypes } from "../Types/Types";

import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';

import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps{
  product:ProductTypes
}
function ProductCard(props:ProductCardProps) {

  const{id,title,price,description,category,image,rating} = props.product;
  const navigate = useNavigate();
  return (
     <Card sx={{ cursor:'pointer',boxShadow:'1px 2px 5px lightgray', width:'330px',height:'550px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center', margin:'60px 10px'}}>
      < img src={image} style={{width:"250px",height:"250px"}} alt={title} />
      <CardContent sx={{ height:'200px' }}>
        <Typography gutterBottom variant="h5" component="div">
         {title.substring(0, 30)}...
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {description.substring(0, 70)}...
        </Typography>
        <Typography variant="h6" sx={{ color: 'text.primary' }}>
          {price} TL
        </Typography>
      </CardContent>
      <CardActions>
        <Button onClick={()=>navigate(`/ProductDetail/${id}`)} size="small" variant="outlined" color="info">Detay</Button>
        
      </CardActions>
    </Card>
  );
}

export default ProductCard;