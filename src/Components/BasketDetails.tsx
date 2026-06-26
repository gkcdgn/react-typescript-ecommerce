
import { Drawer } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../Redux/Store';
import { useDispatch } from 'react-redux';
import { setDrawer } from '../Redux/appSlice';
import type { ProductTypes, UserTypes } from '../Types/Types';
import { Button } from '@mui/material';
import { calculateTotalAmount, removeFromBasket, setBasket } from '../Redux/basketSlice';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { UpdateBalance } from '../Redux/appSlice';




function BasketDetails() {

    const { drawer, currentUser } = useSelector((state: RootState) => state.app);
    const { basket, totalAmount } = useSelector((state: RootState) => state.basket);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(calculateTotalAmount());

    }, [basket]);

    const closeDrawer = () => {
        dispatch(setDrawer(false));
    };



    const removeBasket = (id: number) => {
        dispatch(removeFromBasket(id));
    };

    const buy = () => {
        if (!currentUser) {
        toast.error("Lütfen giriş yapın!");
        return;
    }

    if (currentUser.balance < totalAmount) {
        toast.error("Yetersiz bakiye!");
        return;
    }

    const remainingTotal = currentUser.balance - totalAmount;

    const payload: UserTypes = {
        ...currentUser,
        balance: remainingTotal
    };

    dispatch(UpdateBalance(payload));
    dispatch(setBasket([]));

    toast.success("Siparişiniz alındı!");
       
       
    };



    return (
        <div>
            <Drawer open={drawer} anchor="right" sx={{ width: '400px' }} onClose={closeDrawer}>
                {
                    basket && basket.map((item: ProductTypes) => (
                        <div key={item.id}>
                            <div   style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", padding: "10px 40px" }}>
                                <div style={{ marginRight: "10px" }}>
                                    <img src={item.image} width="60px" height="60px" />
                                </div>
                                <div style={{ width: '300px' }}>

                                    <div style={{ fontFamily: 'arial', fontWeight: 'bold' }}>{item.title.substring(0, 20)}</div>
                                    <div>{item.description.substring(0, 40)}</div>


                                </div>

                                <div style={{ marginRight: '40px' }}>{item.price}₺</div>
                                <div style={{ marginRight: '20px', fontSize: '18px' }}>{item.count}</div>
                                <div><Button onClick={() => removeBasket(item.id)} size='small' sx={{ textTransform: 'none' }} variant='outlined'>Sil</Button></div>
                            </div>



                        </div>


                    ))
                }
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Toplam Tutar: {totalAmount}₺</div>
                    <Button onClick={buy} variant='contained' sx={{ mt: 2 }}>Siparişi Tamamla</Button>
                </div>
            </Drawer>
        </div>
    );
}

export default BasketDetails;