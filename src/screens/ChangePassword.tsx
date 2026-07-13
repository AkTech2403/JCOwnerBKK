import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Text,
  BackHandler,
  TouchableOpacity,
  Image
} from "react-native";
import { Colors, Fonts, Screen } from "constant/appConstants";
import ImageView from "components/ImageView";
import TextInput from "components/TextInput";
import Button from "components/Button";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Loader from "components/Loader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PopUp from "components/PopUp";
import { useChangePasswordMutation } from "services/modules/dashboard";

interface Props {
  navigation: any;
}

const ChangePassword: React.FC<Props> = ({ navigation }) => {

  useEffect(() => {
    const backAction = () => {
      navigation.navigate("Home")
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);

  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const [visible, setVisible] = useState(false);
  const [popUpVisible, setPopUpVisible] = useState(false);

  const [errorText, setErrorText] = useState("");
  const [successText, setSuccessText] = useState("");

  const [changePassword] = useChangePasswordMutation();

  const onLogin = async () => {
    if (password === "") {
      setPasswordError("Enter old password");
    } else if (newPassword === "") {
      setNewPasswordError("Enter new password");
    } else if (confirmPassword === "") {
      setConfirmPasswordError("Enter confirm password");
    } else {
      const jsonData = {
        oldPassword: password,
        newPassword: confirmPassword
      };
      setVisible(true);
      const result: any = await changePassword(JSON.stringify(jsonData));

      if (result.error) {
        setErrorText(result.error.message);
        setPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setSuccessText(result.data.message);
        setPopUpVisible(true);
      }
      setVisible(false);
    }
  };

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      //enableAutomaticScroll={true}
      //enableOnAndroid={true}
    >
      {visible ? <Loader /> : null}
      <PopUp
        title={"Message"}
        positiveText={"OK"}
        visible={popUpVisible}
        onPositivePress={async () => {
          setPopUpVisible(false);
          try {
            await AsyncStorage.clear();
          } catch (e) {
            console.log(e);
          }
          navigation.navigate("Login");
        }}
        children={
          <View>
            <Text style={styles.popUp}>{successText}</Text>
          </View>
        }
      />
      <ImageBackground
        source={require("../assets/image/login_background.png")}
        style={styles.imgStyle}
        resizeMode='cover'
        imageStyle={styles.imgStyle}
      >
        <View style={styles.view}>
          <TouchableOpacity
            activeOpacity={0.5}
            style={{ position:'absolute', top:15, left:15 }}
            onPress={() => navigation.goBack()}
          >
            <Image
              source={require("../assets/image/back.png")}
              style={{ height: 25, width: 25 }}
              resizeMode='contain'
            />
          </TouchableOpacity>
          <ImageView
            source={require("../assets/image/logo.png")}
            style={styles.logo}
            resizeMode='contain'
          />
          <Text style={styles.header}>CHANGE YOUR PASSWORD</Text>
          <TextInput
            placeholder='Old Password'
            placeholderTextColor={Colors.yellow}
            rightIconPress={() => setIsPasswordVisible(!isPasswordVisible)}
            isPasswordVisible={isPasswordVisible}
            secureTextEntry={!isPasswordVisible}
            value={password}
            color={Colors.black}
            onPress={(text: any) => {
              setErrorText("");
              setPasswordError("");
              setNewPassword("");
              setConfirmPassword("");
              setPassword(text);
            }}
            errorText={passwordError}
          />
          <View style={styles.padding}>
            <TextInput
              placeholder='New Password'
              placeholderTextColor={Colors.yellow}
              rightIconPress={() =>
                setIsNewPasswordVisible(!isNewPasswordVisible)
              }
              isPasswordVisible={isNewPasswordVisible}
              secureTextEntry={!isNewPasswordVisible}
              value={newPassword}
              color={Colors.black}
              onPress={(text: any) => {
                setErrorText("");
                setConfirmPassword("");
                setNewPasswordError("");
                setNewPassword(text);
              }}
              errorText={newPasswordError}
            />
          </View>
          <TextInput
            placeholder='Confirm Password'
            placeholderTextColor={Colors.yellow}
            rightIconPress={() =>
              setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
            }
            isPasswordVisible={isConfirmPasswordVisible}
            secureTextEntry={!isConfirmPasswordVisible}
            color={Colors.black}
            onPress={(text: any) => {
              if (newPassword === text) {
                setErrorText("");
                setConfirmPassword(text);
                setConfirmPasswordError("");
              } else {
                setConfirmPasswordError("The password does not match.");
              }
            }}
            errorText={confirmPasswordError}
          />
          <View style={{ paddingTop: 20 }}>
            <Button text={"UPDATE"} style={styles.button} onPress={onLogin} />
            {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
          </View>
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
    paddingVertical: 5
  },
  error: {
    fontSize: 13,
    color: Colors.red,
    paddingTop: 8
  },
  popUp: {
    fontSize: 16,
    fontFamily: Fonts.Medium_KumbhSans,
    color: Colors.white,
    padding: 15
  }
});

export default ChangePassword;
