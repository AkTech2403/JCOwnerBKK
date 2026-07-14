import React from "react";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { Colors, Fonts, Screen } from "constant/appConstants";
import ImageView from "components/ImageView";
import DrawerMenu from "./HomeComponent/DrawerMenu";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Props {
  navigation: any;
  props: any;
}

const CustomDrawerContent: React.FC<Props> = (props) => {

  return (
    <DrawerContentScrollView
      {...props}
      style={styles.container}
      scrollEnabled={false}
      contentContainerStyle={{ flex: 1 }}
    >
      <TouchableOpacity onPress={() => props.navigation.navigate("HomeScreen", { screen: "Home" })}>
        <ImageView
          source={require("../assets/image/logo.png")}
          style={styles.image}
          resizeMode='contain'
        />
      </TouchableOpacity>
      <View style={[styles.divider, { marginTop: 25 }]} />
      <View style={{ flex: 1 }}>
        <ScrollView
          style={{ paddingTop: 10 }}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          <DrawerMenu
            source={require("../assets/image/link.png")}
            title={`${"App Links\nลิงค์แอพ"}`}
            onPress={async () => {
              props.navigation.navigate("HomeScreen", { screen: "AppLinks" });
            }}
          />
          <DrawerMenu
            source={require("../assets/image/resetPasswors.png")}
            title={`${"CHANGE PASSWORD\nเปลี่ยนรหัสผ่าน"}`}
            onPress={async () => {
              props.navigation.navigate("HomeScreen", { screen: "ChangePassword" });
            }}
          />
          <DrawerMenu
            source={require("../assets/image/logout.png")}
            title={`${"LOGOUT\nออกจากระบบ"}`}
            onPress={async () => {
              try {
                await AsyncStorage.clear();
              } catch (e) {
                console.log(e);
              }
              props.navigation.navigate("HomeScreen", { screen: "Login" });
            }}
          />
        </ScrollView>
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.black,
    paddingTop: 30
  },
  image: {
    width: "100%",
    height: Screen.hp("18%")
  },
  divider: {
    height: 1,
    backgroundColor: Colors.yellow
  }
});

export default CustomDrawerContent;
