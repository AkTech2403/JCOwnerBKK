import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Animated,
  BackHandler,
  Platform,
} from "react-native";
import { ClubImages, Colors, Fonts } from "constant/appConstants";
import CustomHeader from "components/CustomHeader";
import ImageWithText from "./HomeComponent/ImageWithText";
import { useGetDayOpenDateMutation } from "services/modules/dashboard";
import Loader from "components/Loader";
import { useSelector } from "react-redux";
import useSilentLoginHook from "../hooks/useSilentLoginHook";

interface Props {
  navigation: any;
}

const Home: React.FC<Props> = ({ navigation }) => {
  const [openDate, setOpenDate] = useState("");
  const [getDayOpenDate] = useGetDayOpenDateMutation();

  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useSilentLoginHook(getAPIStatusCode);

  const handleBackPress = (): any => {
    BackHandler.exitApp();
  };

  useEffect(() => {
    getDate();
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackPress
    );

    return () => backHandler.remove();
  }, []);

  const getDate = async () => {
    try {
      const result: any = await getDayOpenDate({});
      console.log("==result?.data==", result);
      if (result?.data?.success) {
        setOpenDate(result.data.dayOpenDate);
      }
    } catch (error) {
      console.log("==error===", error);
    }
  };

  if (openDate === "") {
    return <Loader />;
  }

  return (
    <>
      <Animated.ScrollView
        contentContainerStyle={{ backgroundColor: Colors.brownDark }}
        showsVerticalScrollIndicator={false}
      >
        <CustomHeader ClubImages={ClubImages} />

        <View style={styles.hostView}>
          <ImageWithText
            imageSource={require("../assets/image/host1.png")}
            title={`${"Day Book\nรายได้และค่าใช้จ่าย"}`}
            textStyle={styles.imageWithTextStyle}
            onPress={() => {
              navigation.navigate("DayBook", { openDate: openDate });
            }}
          />
          <ImageWithText
            imageSource={require("../assets/image/host2.png")}
            title={`${"Stock\nรายงานสต็อค"}`}
            textStyle={styles.imageWithTextStyle}
            onPress={async () => {
              navigation.navigate("StockReport");
            }}
          />
          <ImageWithText
            imageSource={require("../assets/image/throw-money.png")}
            title={"Reports\nรายงาน"}
            textStyle={styles.imageWithTextStyle}
            onPress={async () => {
              navigation.navigate("CurrentStatus");
            }}
          />
          <ImageWithText
            imageSource={require("../assets/image/dj-screen-background.png")}
            title={`${"Advance Booking\nการจอง"}`}
            textStyle={styles.imageWithTextStyle}
            onPress={() => {
              if (openDate) {
                navigation.navigate("AdvanceBooking", { openDate: openDate });
              }
            }}
          />
        </View>
      </Animated.ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  imageWithTextStyle: {
    fontFamily: Fonts.Bold_KumbhSans,
    fontSize: 22,
    color: Colors.yellow,
    //flex: 1,
    textAlignVertical: "center",
    textAlign: "center",
    //paddingTop: Platform.OS === "android" ? 0 : 37
  },
  hostView: {
    backgroundColor: Colors.brownDark,
    paddingVertical: 20,
    flex: 1,
  },
});

export default Home;
