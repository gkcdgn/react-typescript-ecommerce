
import "../Css/RegisterPage.css";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

import { FaUserAlt } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import Button from "@mui/material/Button";

 import { useFormik } from 'formik';
import { RegisterPageSchema } from "../Schemas/RegisterPageSchema";
import RegisterPageService from "../Services/RegisterPageService";
import type { UserTypes } from "../Types/Types";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";



export default function RegisterPage() {

  const navigate= useNavigate();

  const submit=async (values:any)=>{
    try {
      const payload:UserTypes={
        id :values.id,
        username:values.username,
        password:values.password,
        balance:1000
      }
      const response=await RegisterPageService.register(payload);
      if(response){
        clear();
        toast.success("Kayıt Başarılı");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Kayıt Başarısız");
      console.error("HATA:", error);
      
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
    <div className="container">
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
                <Button type="submit" className="kayitol" variant="contained"sx={{marginRight:'10px'}}>Kayıt ol</Button>
                <Button  onClick={clear} variant="contained" color="inherit">Temizle</Button>
            </div>
          </div>
        </form>

        
        
      </div>
    </div>
  );
}
