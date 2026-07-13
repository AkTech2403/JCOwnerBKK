import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { API_URL, LocalStorage, LoginCred, TEST_API_URL } from "constant/appConstants";


const autoLogin = async () => {
  try {
    const jsonData: any = await AsyncStorage.getItem(LoginCred);
    let config = {
      method: 'post',
      url: `${API_URL}api/Login/Login`,
      headers: {
        'Content-Type': 'application/json'
      },
      data: jsonData
    };

    axios.request(config)
      .then((response) => {
        if (response.data.success) {
          AsyncStorage.setItem(LocalStorage, response.data.result.token);
          return response.data.result.token
        }
      })
      .catch((error) => {
        console.log(error);
      });
  } catch (error) {
    console.log("==JSON DATA==error", error)
  }

}

export default autoLogin;