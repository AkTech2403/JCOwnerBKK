import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Platform
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import ImageView from "./ImageView";
import { Colors, Fonts, Screen } from "constant/appConstants";
import Header from "./Header";
import PopUp from "./PopUp";

type CustomHeaderProps = {
  ClubImages: any;
};

const CustomHeader = ({ ClubImages }: CustomHeaderProps) => {
  const navigation = useNavigation<any>();
  const [visible, setVisible] = useState(false);
  const [item, setItem] = useState<any>("");

  return (
    <>
      <ImageBackground
        source={require("../assets/image/home_header.png")}
        imageStyle={styles.imageBackground}
        style={styles.imageBGStyle}
      >
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={styles.drawerView}
          >
            <ImageView
              source={require("../assets/image/drawer.png")}
              style={styles.drawerIcon}
              resizeMode='contain'
            />
          </TouchableOpacity>
          <View style={styles.clubImage}>
            <ImageView
              source={require("../assets/image/logo.png")}
              style={styles.logo}
              resizeMode='contain'
            />
          </View>
          <View>
            <Text style={styles.text}>
              The most fascinating, happening{"\n"}& a must visit club in
              Pattaya City.
            </Text>
          </View>
        </View>
        <PopUp
          title={"Name"}
          positiveText={"OK"}
          visible={visible}
          onPositivePress={() => {
            setVisible(false);
          }}
          children={
            <View>
              <Text style={[styles.allEventImageText, { paddingBottom: 15 }]}>
                {item.name}
              </Text>
            </View>
          }
        />
      </ImageBackground>
    </>
  );
};

const styles = StyleSheet.create({
  imageBackground: {
    height: Screen.height / 2.5,
    width: Screen.width,
    resizeMode: "stretch"
  },
  imageBGStyle: {
    flexDirection: "row",
    height: Screen.height / 2.5,
    backgroundColor: Colors.brown,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center"
  },
  clubImage: {
    flexDirection: "row",
    margin: 10
  },
  logo: {
    height: 170,
    width: 150,
    flex: 1
  },
  text: {
    color: Colors.yellow,
    fontSize: 26,
    fontFamily: Fonts.Regular_MySoul,
    textAlign: "center"
  },
  image: {
    height: 180,
    width: Screen.wp("45%")
  },
  imageView: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingBottom: 25,
    paddingTop: 10
  },
  headerView: {
    flex: 1,
    justifyContent: "flex-end"
  },
  allEventImageText: {
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 20,
    color: Colors.yellow,
    textAlign: "center",
    paddingTop: 18
  },
  drawerIcon: {
    height: 30,
    width: 30,
    margin: 10
  },
  drawerView: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    paddingLeft: 10,
    zIndex: 2000,
    top: Platform.OS === "ios" ? -30 : 0
  }
});
export default CustomHeader;
