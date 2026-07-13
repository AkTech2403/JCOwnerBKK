import { View, Text, StyleSheet, Dimensions } from "react-native";
import React from "react";
import { formatDisplayDate, formatDisplayTime } from "utils/helpers/dateHelper";
import { Colors, Fonts } from "constant/appConstants";
import UserCard from "./UserCard";
const { width, height } = Dimensions.get("window");

const BookedItem = (props: any) => {
  const { item } = props;

  return (
    <UserCard>
      <View style={styles.flexRow}>
        <View style={styles.searchItemRow}>
          <Text style={styles.searchResultItem}>Customer Name</Text>
          <Text style={styles.font}>{item.customerName}</Text>
        </View>
        <View style={[styles.searchItemRow]}>
          <Text style={styles.searchResultItem}>Reserved On</Text>
          <View style={{ flexDirection: "row" }}>
            <Text style={styles.font}>{formatDisplayDate(item.bookedOn)}</Text>
            <Text style={styles.font}> {formatDisplayTime(item.bookedOn)}</Text>
          </View>
        </View>
      </View>
      <View style={styles.flexRow}>
        <View
          style={[styles.searchItemRow, { borderTopColor: Colors.transparent }]}
        >
          <Text style={styles.font}>{item.orderType}</Text>
          <Text style={styles.font}>{item.locationName}</Text>
          <Text style={styles.font}>
            {item.resourceTypeName} {item.resourceName}
          </Text>
        </View>
        <View
          style={[
            styles.searchItemRow,
            {
              borderTopColor: Colors.transparent,
              backgroundColor: Colors.black,
            },
          ]}
        >
          <Text
            style={[
              styles.font,
              { color: Colors.white, textTransform: "uppercase" },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>
      <View
        style={{
          backgroundColor: Colors.white,
          flexDirection: "row",
          paddingTop: 5,
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.searchResultItem}>
            Booked by: &nbsp;
            <Text style={styles.searchResultValue}>{item.bookedBy}</Text>
          </Text>
        </View>
        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <Text style={styles.searchResultItem}>
            Bill Amount: &nbsp;
            <Text style={styles.searchResultValue}>
              {`฿ ${item.totalBillAmount}`}
            </Text>
          </Text>
        </View>
      </View>
    </UserCard>
  );
};

const styles = StyleSheet.create({
  searchResultValue: {
    fontFamily: Fonts.Bold_KumbhSans,
    fontSize: 15,
    color: Colors.black,
  },
  searchResultItem: {
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 14,
    color: Colors.black,
  },
  font: {
    fontFamily: Fonts.Bold_KumbhSans,
    color: Colors.black,
  },
  searchItemRow: {
    width: width * 0.45,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    backgroundColor: Colors.white,
  },
  flexRow: {
    flexDirection: "row",
  },
});
export default BookedItem;
