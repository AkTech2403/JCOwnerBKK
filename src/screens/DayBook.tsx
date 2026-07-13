import React, { useState, useEffect } from "react";
import { Colors, Fonts } from "../constant/appConstants";
import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  RefreshControl,
  BackHandler,
  Platform
} from "react-native";
import StaticHeader from "components/StaticHeader";
import {
  useGetLocationPaymentListMutation,
  useGetPaymentSummaryMutation
} from "services/modules/dashboard";
import Loader from "components/Loader";
import DateTimeBox from "components/DateTimeBox";
import Button from "components/Button";
import { useSelector } from "react-redux";
import useSilentLoginHook from "../hooks/useSilentLoginHook";

interface Props {
  navigation: any;
  route: any;
}
const DayBook: React.FC<Props> = ({ navigation, route }) => {
  const { params } = route;

  const [startDate, setStartDate] = useState(params.openDate);
  const [endDate, setEndDate] = useState(params.openDate);

  const [income, setIncome] = useState([]);
  const [expense, setExpense] = useState(0);
  const [commission, setCommission] = useState([]);

  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [locationTotal, setLocationTotal] = useState(0);
  const [expenseTotal, setExpenseTotal] = useState(0);

  const [expenseSummery, setExpenseSummery] = useState(0);
  const [totalSummery, setTotalSummery] = useState(0);

  const [getLocationPaymentList] = useGetLocationPaymentListMutation();
  const [getPaymentSummary] = useGetPaymentSummaryMutation();

  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useSilentLoginHook(getAPIStatusCode);

  useEffect(() => {
    getPaymentList(startDate, endDate);
    paymentSummery();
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

  const paymentSummery = async () => {
    const result: any = await getPaymentSummary({});
    if (result.data.success) {
      setExpenseSummery(result.data.paymentSummary.expenses);
      setTotalSummery(result.data.paymentSummary.totalIncome);
    }
  };

  const getPaymentList = async (start: any, end: any) => {
    setIsLoading(true);
    const dateWiseJson = {
      bookingFrom: start,
      bookingTo: end
    };
    try {
      const result: any = await getLocationPaymentList(dateWiseJson);
      if (result.data.success) {
        const locationPayment = result.data.locationPaymentList.locationPayment;
        //const roleCommission = result.data.locationPaymentList.roleCommission;
        const expenses = result.data.locationPaymentList.expenses;

        const locationPaymentTotal =
          locationPayment.length > 0
            ? locationPayment.reduce(
                (sum: any, location: any) =>
                  sum + parseFloat(location.totalCost),
                0
              )
            : 0;

        const totalSum = locationPaymentTotal - expenses;
        setLocationTotal(locationPaymentTotal);
        //setExpenseTotal(expenses);
        /* const addCommissionWord =
          roleCommission.length > 0 &&
          roleCommission.map((item: any) => {
            if (item.roleName === "Group Captain") {
              return { ...item, roleName: "Group Captain Commission" };
            } else if (item.roleName === "Agent") {
              return { ...item, roleName: "Agent Commission" };
            }
            return item;
          }); */

        setIncome(locationPayment);
        //setCommission(addCommissionWord);
        setExpense(expenses);
        setTotal(totalSum);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await getPaymentList(startDate, endDate);
    setRefreshing(false);
  };

  const renderIncomeItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.itemView}
      onPress={() =>
        navigation.navigate("DayBookItemWise", {
          type: "Location",
          data: item,
          title: item.location,
          openDate: params.openDate,
          sDate: startDate,
          eDate: endDate
        })
      }
    >
      <Text style={styles.itemText}>{item.location.toUpperCase()}</Text>
      <Text style={styles.itemCost}>{`฿ ${item.totalCost}`}</Text>
    </TouchableOpacity>
  );

  /* const renderCommissionItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.itemView}
      onPress={() => {
        navigation.navigate("DayBookItemWise", {
          type: "RoleCommission",
          data: item,
          title: item.roleName,
          openDate: params.openDate,
          sDate: startDate,
          eDate: endDate
        });
      }}
    >
      <Text style={[styles.itemText, { fontStyle: "italic" }]}>
        {item.roleName.toUpperCase()}
      </Text>
      <Text style={styles.itemCommission}>{`฿ ${item.commission}`}</Text>
    </TouchableOpacity>
  ); */

  return (
    <View style={styles.container}>
      <StaticHeader title='DAY BOOK' />
      {isLoading ? (
        <Loader />
      ) : (
        <View style={{ flex: 1 }}>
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
                  await getPaymentList(startDate, endDate);
                }}
              />
            </View>
          </View>

          <View style={styles.subContainer}>
            <ScrollView
              style={{ marginTop: 5 }}
              contentContainerStyle={{ paddingBottom: 5 }}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            >
              <FlatList
                data={income}
                keyExtractor={(item: any) => item.locationId.toString()}
                renderItem={renderIncomeItem}
                ItemSeparatorComponent={() => (
                  <View style={{ marginVertical: 5 }} />
                )}
                scrollEnabled={false}
              />

              <View
                style={[
                  styles.itemView,
                  { marginTop: 10, backgroundColor: Colors.white }
                ]}
              >
                <Text style={[styles.itemText, { color: Colors.black }]}>
                  {"SUBTOTAL (SALE)\nผลรวมย่อย"}
                </Text>
                <Text
                  style={[styles.itemCommission, { color: Colors.black }]}
                >{`฿ ${locationTotal.toFixed(0)}`}</Text>
              </View>

              <TouchableOpacity
                style={[styles.itemView, { marginTop: 10 }]}
                onPress={() =>
                  navigation.navigate("DayBookItemWise", {
                    type: "Expense",
                    data: {},
                    title: "EXPENSES",
                    sDate: startDate,
                    eDate: endDate
                  })
                }
              >
                <Text
                  style={
                    Platform.OS === "android"
                      ? styles.itemTextAndroid
                      : styles.itemTextIOS
                  }
                >
                  {"EXPENSES\nค่าใช้จ่าย"}
                </Text>
                <Text style={styles.itemCommission}>{`฿ ${expense}`}</Text>
              </TouchableOpacity>
              {/* <View style={{ paddingTop: 10 }}>
                <FlatList
                  data={commission}
                  keyExtractor={(item: any) => item.roleName}
                  renderItem={renderCommissionItem}
                  ItemSeparatorComponent={() => (
                    <View style={{ marginVertical: 5 }} />
                  )}
                  scrollEnabled={false}
                />
                <View
                  style={[
                    styles.itemView,
                    { marginTop: 10, backgroundColor: Colors.white }
                  ]}
                >
                  <Text style={[styles.itemText, { color: Colors.black }]}>
                    SUB. TOTAL (EXP.)
                  </Text>
                  <Text
                    style={[styles.itemCommission, { color: Colors.black }]}
                  >{`฿ ${expenseTotal}`}</Text>
                </View>
              </View>
              <View
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: Colors.yellow
                }}
              ></View> */}
              <View
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: Colors.yellow,
                  marginTop: 10
                }}
              />
              <View
                style={[
                  styles.itemView,
                  { marginTop: 10, backgroundColor: Colors.white }
                ]}
              >
                <Text style={[styles.itemText, { color: Colors.black }]}>
                  {"NET AMOUNT (SALE - EXP.)\nปริมาณสุทธิ"}
                </Text>
                <Text
                  style={[styles.itemCommission, { color: Colors.black }]}
                >{`฿ ${total.toFixed(0)}`}</Text>
              </View>

              <Text style={[styles.currentMonthText]}>Current Month Total</Text>
              <View style={styles.itemView}>
                <Text style={styles.extraItemText}>
                  {"NET SALES\nของการขาย"}
                </Text>
                <Text style={styles.itemCost}>{`฿ ${totalSummery}`}</Text>
              </View>
              <View style={[styles.itemView, { marginVertical: 10 }]}>
                <Text
                  style={
                    Platform.OS === "android"
                      ? styles.extraItemTextAndroid
                      : styles.extraItemTextIOS
                  }
                >
                  {"NET EXPENSES\nรายจ่าย"}
                </Text>
                <Text
                  style={styles.itemCommission}
                >{`฿ ${expenseSummery}`}</Text>
              </View>
              <View
                style={[styles.itemView, { backgroundColor: Colors.white }]}
              >
                <Text style={[styles.extraItemText, { color: Colors.black }]}>
                  {"NET INCOME\nรายได้สุทธิ"}
                </Text>
                <Text
                  style={[styles.itemCommission, { color: Colors.black }]}
                >{`฿ ${(totalSummery - expenseSummery).toFixed(0)}`}</Text>
              </View>
            </ScrollView>
            {/* {!commission && expense === 0 && income.length === 0 ? (
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: 0,
                  right: 0,
                  paddingHorizontal: 30
                }}
              >
                <Text style={[styles.noDataAvailable]}>
                  I'm sorry, but there is no data available at this time.
                </Text>
              </View>
            ) : null} */}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.brownDark
  },
  subContainer: {
    padding: 20,
    flex: 1
  },
  back: {
    color: Colors.white,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 18,
    textAlign: "center",
    alignSelf: "center",
    paddingLeft: 15
  },
  itemView: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderColor: Colors.yellow,
    borderWidth: 1,
    padding: 12
  },
  itemText: {
    color: Colors.yellow,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 13,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center"
  },
  itemTextAndroid: {
    color: Colors.yellow,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 13,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center",
    fontStyle:'italic'
  },
  itemTextIOS: {
    color: Colors.yellow,
    fontStyle:'italic',
    fontSize: 13,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center"
  },
  extraItemText: {
    color: Colors.yellow,
    fontFamily: Fonts.Medium_KumbhSans,
    fontSize: 14,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center"
  },
  extraItemTextAndroid: {
    color: Colors.yellow,
    fontFamily: Fonts.Medium_KumbhSans,
    fontSize: 14,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center",
    fontStyle: "italic"
  },
  extraItemTextIOS: {
    color: Colors.yellow,
    fontStyle: "italic",
    fontSize: 14,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center"
  },
  currentMonthText: {
    color: Colors.yellow,
    fontFamily: Fonts.Bold_KumbhSans,
    fontSize: 18,
    paddingVertical: 10
  },
  noDataAvailable: {
    color: Colors.white,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 16,
    alignSelf: "center",
    textAlignVertical: "center",
    flex: 1
  },
  itemCost: {
    color: Colors.white,
    fontFamily: Fonts.SemiBold_KumbhSans,
    fontSize: 16,
    alignSelf: "center",
    textAlignVertical: "center"
  },
  itemCommission: {
    color: Colors.redCost,
    fontFamily: Fonts.SemiBold_KumbhSans,
    fontSize: 16,
    alignSelf: "center",
    textAlignVertical: "center"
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
  }
});
export default DayBook;
