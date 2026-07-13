import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, LocalStorage, LoginCred } from "../constant/appConstants";
import React, { useEffect } from "react";
import { View } from "react-native";
import { useSelector } from "react-redux";
import { useLoginMutation } from "services/modules/dashboard";
import useUpdate from "../hooks/useUpdate";
import useSilentLoginHook from "../hooks/useSilentLoginHook";

interface Props {
  navigation: any;
}

const AuthScreen: React.FC<Props> = ({ navigation }) => {
  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useUpdate();
  useSilentLoginHook(getAPIStatusCode);
  /* const getAPIStatusCode = useSelector((state: any) => state);
  const [login] = useLoginMutation(); */

  const getToken = async () => {
    try {
      const tokenValue = await AsyncStorage.getItem(LocalStorage);
      if (tokenValue) {
        navigation.navigate("Home");
      } else {
        navigation.navigate("Login");
      }
      return tokenValue;
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getToken();
  }, []);

  /* const checkLogin = async () => {
    const jsonData: any = await AsyncStorage.getItem(LoginCred);
    const data = JSON.parse(jsonData);
    const result: any = await login(data);
    console.log("==result.data.token==", result.data.token);
    if (result.data.token) {
      AsyncStorage.setItem(LocalStorage, result.data.token);
    }
  };

  useEffect(() => {
    if (getAPIStatusCode.response.status == 401) {
      checkLogin();
    }
  }, [getAPIStatusCode]); */

  return <View style={{ backgroundColor: Colors.brown, flex: 1 }} />;
};

export default AuthScreen;
