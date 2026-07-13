import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Text,
  BackHandler
} from "react-native";
import {
  Colors,
  Fonts,
  LocalStorage,
  LoginCred,
  Screen
} from "constant/appConstants";
import ImageView from "components/ImageView";
import TextInput from "components/TextInput";
import Button from "components/Button";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Loader from "components/Loader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLoginMutation } from "services/modules/dashboard";

interface Props {
  navigation: any;
}

const Login: React.FC<Props> = ({ navigation }) => {
  const [userName, setUserName] = useState("");
  const [userNameError, setUserNameError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  const [login] = useLoginMutation();

  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, []);

  const onLogin = async () => {
    if (userName === "") {
      setUserNameError("Enter username");
    } else if (password === "") {
      setPasswordError("Enter password");
    } else {
      const jsonData = {
        username: userName,
        password: password
      };
      setVisible(true);

      try {
        const result: any = await login(jsonData);
        if (result.data?.success) {
          try {
            AsyncStorage.setItem(LocalStorage, result.data.token);
            AsyncStorage.setItem(LoginCred, JSON.stringify(jsonData));
          } catch (error) {
            console.log(error);
          }
          navigation.navigate("Home");
        } else {
          setError(result.error.message);
        }
        setVisible(false);
      } catch (error) {
        setVisible(false);
      }
    }
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      //enableAutomaticScroll={true}
      //enableOnAndroid={true}
    >
      <ImageBackground
        source={require("../assets/image/login_background.png")}
        style={styles.imgStyle}
        resizeMode='cover'
        imageStyle={styles.imgStyle}
      >
        <View style={styles.view}>
          {visible ? <Loader /> : null}
          <ImageView
            source={require("../assets/image/logo.png")}
            style={styles.logo}
            resizeMode='contain'
          />
          <Text style={styles.header}>LOGIN TO YOUR ACCOUNT</Text>
          <TextInput
            placeholder='Username / Mobile Number'
            placeholderTextColor={Colors.yellow}
            value={userName}
            color={Colors.black}
            onPress={(text: any) => {
              setError("");
              setUserNameError("");
              setUserName(text);
            }}
            errorText={userNameError}
          />
          <View style={styles.padding}>
            <TextInput
              placeholder='Password'
              placeholderTextColor={Colors.yellow}
              rightIconPress={() => setIsPasswordVisible(!isPasswordVisible)}
              isPasswordVisible={isPasswordVisible}
              secureTextEntry={!isPasswordVisible}
              value={password}
              color={Colors.black}
              onPress={(text: any) => {
                setError("");
                setPasswordError("");
                setPassword(text);
              }}
              errorText={passwordError}
            />
          </View>
          <Button text={"LOGIN"} style={styles.button} onPress={onLogin} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      </ImageBackground>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  imgStyle: {
    height: Screen.hp("100%"),
    width: Screen.wp("100%")
  },
  logo: {
    height: 200,
    width: 100,
    alignSelf: "center"
  },
  view: {
    padding: 20
  },
  header: {
    fontFamily: Fonts.Regular_GildaDisplay,
    color: Colors.yellow,
    fontSize: 22,
    textAlign: "center",
    paddingTop: 50,
    paddingBottom: 20
  },
  button: {
    height: 55,
    backgroundColor: Colors.black,
    borderColor: Colors.yellow,
    borderWidth: 2,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  padding: {
    paddingTop: 15,
    paddingBottom: 30
  },
  error: {
    fontSize: 14,
    color: Colors.red,
    paddingLeft: 7,
    paddingTop: 5
  }
});

export default Login;
