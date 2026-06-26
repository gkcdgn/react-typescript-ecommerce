import axios from "../Config/AxiosConfig";
import type{ AxiosResponse } from "axios";
import type { UserTypes } from "../Types/Types";

class LoginPageService {
 login():Promise<UserTypes[]> {
    return new Promise((resolve:any, reject:any) => {
      axios.get("/users")
      .then((response:AxiosResponse<any,any>) => {
        resolve(response.data);
      })
      .catch((error:any) => {
        reject(error);
      });
    });
 }

    
}
export default new LoginPageService();