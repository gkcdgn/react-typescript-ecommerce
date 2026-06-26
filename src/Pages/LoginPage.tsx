import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { FaUserAlt } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import Button from "@mui/material/Button";
import { useFormik } from "formik";
import { RegisterPageSchema } from "../Schemas/RegisterPageSchema";
import '../Css/LoginPage.css'
import LoginPageService from "../Services/LoginPageService";
import { useDispatch } from "react-redux";
import { setloading } from "../Redux/appSlice";
import type { UserTypes } from "../Types/Types";
import { toast } from "react-toastify";
import { setCurrentUser } from "../Redux/appSlice";
import { useNavigate } from "react-router-dom";


interface CheckUserType {
  result:boolean,
  currentUser:UserTypes| null
}



export default function LoginPage() {


  const dispatch = useDispatch();
  const navigate = useNavigate();

  const checkUser=(userList:UserTypes[],username:string,password:string) :CheckUserType =>{
    const response :CheckUserType={result:false,currentUser:null}
    userList.forEach((user:UserTypes)=>{
      if(user.username === username && user.password === password){
        response.result=true;
        response.currentUser=user;
      }
    });
    return response;
  }

 const submit= async (values:any )=>{

  try {
    dispatch(setloading(true));
    const response:UserTypes[] = await LoginPageService.login();
    if(response){
      const checkUserResponse :CheckUserType=checkUser(response,values.username,values.password);
      if(checkUserResponse.result && checkUserResponse.currentUser){
       
          dispatch(setCurrentUser(checkUserResponse.currentUser));
          localStorage.setItem("currentUser",JSON.stringify(checkUserResponse.currentUser));
          navigate("/");


        
        
      }else{
         toast.error("Kullanıcı adı veya şifre hatalı");
      }


    }
    console.log(response);
  } catch (error) {
    toast.error("kullanıcı adı veya şifre hatalı !" + error);
    

    
  }finally{
    dispatch(setloading(false));
  }

 }

   const {values,handleSubmit,handleChange,errors,resetForm}=useFormik({
      initialValues:{
        username:'',
        password:''
      },
  
      onSubmit:submit,
  
      validationSchema :RegisterPageSchema
    })

    const clear=()=>{
      resetForm();
    }
  
  return (
    <div className="Login">
      <div className="main">
        <form onSubmit={handleSubmit}>
          <div className="form-div">
            <TextField
            sx={{width:'400px',marginBottom:'25px'}}
              id="username"
              value={values.username}
              onChange={handleChange}
              placeholder="kullanıcı Adı"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <FaUserAlt />
                    </InputAdornment>
                  ),
                },
              }}
              variant="standard"
              helperText={errors.username && <span style={{color:"red"}}>{errors.username as string}</span>}
            />





             <TextField
             sx={{width:'400px',marginBottom:'25px'}}
              id="password"
              placeholder="Parolanızı Giriniz"
              value={values.password}
              onChange={handleChange}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <CiLock />
                    </InputAdornment>
                  ),
                },
              }}
              variant="standard"
              helperText={errors.password && <span style={{color:"red"}}>{errors.password as string}</span>}
            />

            <div>
                <Button type="submit" className="kayitol" variant="contained"sx={{marginRight:'10px'}}>Giriş Yap</Button>
                <Button  onClick={clear} variant="contained" color="inherit">Temizle</Button>
            </div>
          </div>
        </form>

        
        
      </div>
    </div>
  )
}

