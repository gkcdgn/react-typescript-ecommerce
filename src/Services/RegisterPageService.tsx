import type { AxiosResponse } from "axios";
import axios from "../Config/AxiosConfig";
import type { UserTypes } from "../Types/Types";


class RegisterPageService {
    register(newUser:UserTypes): Promise<UserTypes> {

        return new Promise((resolve:any, reject:any) => {
            axios.post("/users", newUser)
            .then((response:AxiosResponse<any,any>) => resolve(response.data))
            .catch((error:any) => reject(error))

        });
                
           
    }
}



export default new RegisterPageService();




