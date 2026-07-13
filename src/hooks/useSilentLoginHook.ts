import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginCred, LocalStorage } from "../constant/appConstants";
import { useLoginMutation } from "services/modules/dashboard";

const useSilentLoginHook = (statusCode: number) => {
  const [login] = useLoginMutation();
  console.log("==statusCode==", statusCode)
  useEffect(() => {
    const checkLogin = async () => {
      const jsonData: any = await AsyncStorage.getItem(LoginCred);
      const data = JSON.parse(jsonData);
      const result: any = await login(data);
      console.log("==result.data==", result.data)
      if (result.data.token) {
        AsyncStorage.setItem(LocalStorage, result.data.token);
      }
    };

    if (statusCode === 404) {
      checkLogin();
    }
  }, [statusCode]);

  return null;
};

export default useSilentLoginHook;
