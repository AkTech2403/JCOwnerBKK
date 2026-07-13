import { View, Text, StyleSheet, FlatList, BackHandler } from "react-native";
import React, { useEffect, useState } from "react";
import { useGetBookedResourceListMutation } from "services/modules/dashboard";
import StaticHeader from "components/StaticHeader";
import { Colors, Fonts } from "constant/appConstants";
import DateTimeBox from "components/DateTimeBox";
import Button from "components/Button";
import BookedItem from "components/BookedItem";
import { useSelector } from "react-redux";
import useSilentLoginHook from "../hooks/useSilentLoginHook";

interface Props {
  navigation: any;
  route: any;
}

const AdvanceBooking: React.FC<Props> = ({ navigation, route }) => {
  const { params } = route
  const [resourceList, setResourceList] = useState([]);
  const [startDate, setStartDate] = useState(params.openDate);
  const [endDate, setEndDate] = useState(params.openDate);

  const [getBookedResourceList] = useGetBookedResourceListMutation();

  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useSilentLoginHook(getAPIStatusCode);

  const getResourceList = async (start: any, end: any) => {
    const dateWiseJson = {
      bookingFrom: start,
      bookingTo: end
    };

    const result: any = await getBookedResourceList(dateWiseJson);
    if (result.data.success) {
      setResourceList(result.data.bookedResourceList);
    }
  };

  useEffect(() => {
    getResourceList(startDate, endDate);
  }, []);

  useEffect(() => {
    const backAction = () => {
      navigation.navigate("Home");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <View style={styles.container}>
      <StaticHeader title={"Advance Booking"} />
      <View style={styles.dateView}>
        <View>
          <Text style={styles.dateTitle}>Start Date</Text>
          <DateTimeBox
            textStyle={styles.dateTitleStyle}
            container={styles.dateContainer}
            dateStyle={styles.dateStyle}
            placeHolder='DD/MM/YYYY'
            onDateSelect={(date: any) => setStartDate(date)}
            eventData={startDate}
            selectedColor={Colors.black}
            selectedDate={startDate}
          />
        </View>
        <View>
          <Text style={styles.dateTitle}>End Date</Text>
          <DateTimeBox
            textStyle={styles.dateTitleStyle}
            container={styles.dateContainer}
            dateStyle={styles.dateStyle}
            placeHolder='DD/MM/YYYY'
            onDateSelect={(date: any) => setEndDate(date)}
            eventData={endDate}
            selectedColor={Colors.black}
          />
        </View>
        <View style={{ alignSelf: "center", paddingTop: 28 }}>
          <Button
            text='Show'
            style={styles.button}
            onPress={async () => {
              setResourceList([]);
              await getResourceList(startDate, endDate);
            }}
          />
        </View>
      </View>
      <View style={{ flex: 1 }}>
        <FlatList
          data={resourceList}
          renderItem={({ item }) => <BookedItem item={item} />}
          contentContainerStyle={{ backgroundColor: Colors.white }}
          keyExtractor={(item: any, index: any) => index.toString()}
          initialNumToRender={15}
          maxToRenderPerBatch={10}
          windowSize={10}
          updateCellsBatchingPeriod={50}
          removeClippedSubviews={true}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  dateTitleStyle: {
    color: Colors.black,
    fontSize: 20,
    fontFamily: Fonts.Regular_KumbhSans,
    alignSelf: "center"
  },
  dateStyle: {
    height: 38,
    borderColor: Colors.black,
    borderWidth: 1,
    justifyContent: "center",
    width: 130,
    borderRadius: 10,
    backgroundColor: Colors.white
  },
  button: {
    height: 38,
    backgroundColor: Colors.black,
    borderColor: Colors.yellow,
    borderWidth: 2,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    width: 100
  },
  dateView: {
    backgroundColor: Colors.dashBoardDateBackGround,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 5,
    paddingBottom: 25,
    paddingLeft: 5,
    paddingRight: 5
  },
  dateTitle: {
    fontSize: 18,
    color: Colors.yellow,
    fontFamily: Fonts.Medium_KumbhSans,
    textAlign: "center",
    paddingBottom: 5
  }
});

export default AdvanceBooking;
