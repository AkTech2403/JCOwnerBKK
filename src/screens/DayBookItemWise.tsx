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
  BackHandler,
} from "react-native";
import StaticHeader from "components/StaticHeader";
import {
  useGetLocationPaymentDetailMutation,
  useGetCommissionDetailsMutation,
  useGetRoleCommissionDetailMutation,
  useGetExpensesDetailMutation,
} from "services/modules/dashboard";
import Loader from "components/Loader";
import { Table, Row, TableWrapper, Cell } from "react-native-table-component";
import DateTimeBox from "components/DateTimeBox";
import Button from "components/Button";
import { formatDisplayDate } from "utils/helpers/dateHelper";
import { useSelector } from "react-redux";
import useSilentLoginHook from "../hooks/useSilentLoginHook";

interface Props {
  navigation: any;
  route: any;
}

const parseTableData = async (table: any) => {
  const table_data = await Promise.all(
    table.map(async (data: any, index: any) => [
      `${index + 1}`,
      `${formatDisplayDate(data.date)}`,
      `${data.name}`,
      `${data.title}`,
      `${data.amount}`,
      `${data.particulars}`,
    ])
  );
  return table_data;
};

const tableHead = [
  "Sr No",
  "Date",
  "Expense Head",
  "Title",
  "Amount",
  "Particulars",
];

const widthArr = [40, 100, 130, 140, 90, 130];

const DayBookItemWise: React.FC<Props> = ({ navigation, route }) => {
  const { data, type, title, sDate, eDate } = route.params;

  const [startDate, setStartDate] = useState(sDate);
  const [endDate, setEndDate] = useState(eDate);

  const [income, setIncome] = useState([]);
  const [commission, setCommission] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const [expensesDetail, setExpensesDetail] = useState<any>([]);
  const [expensesDetailTotal, setExpensesDetailTotal] = useState(0);

  const [roleCommissionDetail, setRoleCommissionDetail] = useState([]);
  const [roleCommissionDetailTotal, setRoleCommissionDetailTotal] = useState(0);

  const [getLocationPaymentDetail] = useGetLocationPaymentDetailMutation();
  const [getCommissionDetails] = useGetCommissionDetailsMutation();
  const [getRoleCommissionDetail] = useGetRoleCommissionDetailMutation();
  const [getExpensesDetail] = useGetExpensesDetailMutation();

  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useSilentLoginHook(getAPIStatusCode);

  const getPaymentList = async (locationId: any, start: any, end: any) => {
    setIsLoading(true);
    const dateWiseJson = {
      bookingFrom: start,
      bookingTo: end,
      locationId: locationId,
    };
    const result: any = await getLocationPaymentDetail(dateWiseJson);

    if (result.data.success) {
      const locationPayment = result.data.locationPaymentDetail.payments;
      //const roleCommission = result.data.locationPaymentDetail.roleCommission;

      const locationPaymentTotal =
        locationPayment === undefined
          ? 0
          : locationPayment.length > 0
          ? locationPayment.reduce(
              (sum: any, location: any) => sum + parseFloat(location.totalCost),
              0
            )
          : 0;

      /* const roleCommissionTotal =
        roleCommission === undefined
          ? 0
          : roleCommission.length > 0 &&
            roleCommission.reduce(
              (sum: any, location: any) => sum + location.commission,
              0
            ); */

      const totalSum = locationPaymentTotal;
      console.log("==locationPaymentTotal==", locationPaymentTotal);
      setIncome(locationPayment);
      //setCommission(roleCommission);
      //setExpense(expenses);
      setTotal(totalSum);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (type === "Location" && data) {
      getPaymentList(data.locationId, startDate, endDate);
    } else if (type === "Expense") {
      getExpenses(startDate, endDate);
    } else if (type === "RoleCommission" && data) {
      getRoleCommission(data.roleId, startDate, endDate);
    }
  }, [route]);

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const getExpenses = async (start: any, end: any) => {
    const dateWiseJson = {
      bookingFrom: start,
      bookingTo: end,
    };

    const result: any = await getExpensesDetail(dateWiseJson);

    if (result.data.success) {
      const data = result.data.expensesDetail;
      /* const total = data.reduce(
        (sum: any, location: any) => sum + location.amount,
        0
      );
      setExpensesDetail(data);
      setExpensesDetailTotal(total); */
      if (data.length > 0) {
        const result = await parseTableData(data);
        const totalRow = await getCalculation(result);
        setExpensesDetail([...result, totalRow]);
      }
    }
  };

  const getRoleCommission = async (roleId: any, start: any, end: any) => {
    const dateWiseJson = {
      bookingFrom: start,
      bookingTo: end,
      roleId: roleId,
    };
    const result: any = await getRoleCommissionDetail(dateWiseJson);
    if (result.data.success) {
      const data = result.data.roleComissionDetail.commissions;
      const total = data.reduce(
        (sum: any, location: any) => sum + location.commission,
        0
      );
      setRoleCommissionDetail(data);
      setRoleCommissionDetailTotal(total);
    }
  };

  const renderIncomeItem = ({ item }: any) => (
    <View style={styles.itemView}>
      <Text style={styles.itemText}>{item.name.toUpperCase()}</Text>
      <Text style={styles.itemCost}>{`฿ ${item.totalCost}`}</Text>
    </View>
  );

  /* const renderCommissionItem = ({ item }: any) => (
    <View style={styles.itemView}>
      <Text style={styles.itemText}>{item.roleName.toUpperCase()}</Text>
      <Text style={styles.itemCommission}>{`฿ ${item.commission}`}</Text>
    </View>
  ); */

  const renderRoleCommissionDetails = ({ item }: any) => (
    <View style={styles.itemView}>
      <Text style={styles.itemText}>{item.name.toUpperCase()}</Text>
      <Text style={styles.itemCost}>{`฿ ${item.commission}`}</Text>
    </View>
  );

  const getCalculation = (rowData: any) => {
    const columnsToTotal = [4];
    const columnTotals = columnsToTotal.map((columnIndex) =>
      rowData.reduce(
        (acc: any, row: any) => acc + (parseFloat(row[columnIndex]) || 0),
        0
      )
    );
    const totalRow = Array.from({ length: rowData[0].length }, (_, i) =>
      columnsToTotal.includes(i)
        ? !isNaN(columnTotals[columnsToTotal.indexOf(i)])
          ? columnTotals[columnsToTotal.indexOf(i)]
          : ""
        : ""
    );
    return totalRow;
  };

  const flatListData = [
    { type: "header" },
    ...expensesDetail.map((cellData: any, index: any) => ({
      type: "row",
      cellData,
      index,
    })),
  ];

  const renderCell = ({ item, index }: any) => {
    if (item.type === "header") {
      return (
        <Table key={index.toString()} borderStyle={styles.table}>
          <Row
            data={tableHead}
            style={styles.head}
            textStyle={styles.tableText}
            widthArr={widthArr}
          />
        </Table>
      );
    } else if (item.type === "row") {
      return (
        <Table
          key={index.toString()}
          borderStyle={styles.table2}
          style={{ flexDirection: "row" }}
        >
          <TableWrapper style={{ flexDirection: "row", height: 50 }}>
            {item.cellData.map((cellItem: any, cellIndex: any) => (
              <Cell
                key={cellIndex}
                style={{ width: widthArr[cellIndex] }}
                data={
                  cellIndex === 4 ? (
                    <Text style={styles.rowText}>{`฿ ${cellItem}`}</Text>
                  ) : (
                    <Text style={styles.rowText}>{cellItem}</Text>
                  )
                }
              />
            ))}
          </TableWrapper>
        </Table>
      );
    }
  };

  return (
    <View style={styles.container}>
      <StaticHeader title={title.toUpperCase()} />
      <View style={styles.dateView}>
        <View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              activeOpacity={0.5}
              style={{ flexDirection: "row", paddingLeft: 5 }}
              onPress={() => navigation.goBack()}
            >
              <Image
                source={require("../assets/image/back.png")}
                style={{ height: 25, width: 25 }}
                resizeMode="contain"
              />
              {/* <Text style={styles.back}>Back</Text> */}
            </TouchableOpacity>
            <Text style={styles.dateTitle}>Start Date</Text>
          </View>
          <DateTimeBox
            textStyle={styles.dateTitleStyle}
            container={styles.dateContainer}
            dateStyle={styles.dateStyle}
            placeHolder="DD/MM/YYYY"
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
            placeHolder="DD/MM/YYYY"
            onDateSelect={(date: any) => setEndDate(date)}
            eventData={endDate}
            selectedColor={Colors.black}
          />
        </View>
        <View style={{ alignSelf: "center", paddingTop: 28 }}>
          <Button
            text="Show"
            style={styles.button}
            onPress={async () => {
              if (type === "Location" && data) {
                getPaymentList(data.locationId, startDate, endDate);
              } else if (type === "Expense") {
                getExpenses(startDate, endDate);
              } else if (type === "RoleCommission" && data) {
                getRoleCommission(data.roleId, startDate, endDate);
              }
            }}
          />
        </View>
      </View>
      <View>
        {isLoading ? (
          <Loader />
        ) : (
          <ScrollView
            contentContainerStyle={{ paddingBottom: 50 }}
            showsVerticalScrollIndicator={false}
          >
            {type === "Location" ? (
              <View style={styles.subContainer}>
                <FlatList
                  data={income}
                  keyExtractor={(item: any) => item.name}
                  renderItem={renderIncomeItem}
                  ItemSeparatorComponent={() => (
                    <View style={{ marginVertical: 2 }} />
                  )}
                  scrollEnabled={false}
                />
                {/* <View style={{ paddingTop: 5 }}>
                  <FlatList
                    data={commission}
                    keyExtractor={(item: any) => item.roleName}
                    renderItem={renderCommissionItem}
                    ItemSeparatorComponent={() => (
                      <View style={{ marginVertical: 2 }} />
                    )}
                    scrollEnabled={false}
                  />
                </View> */}
              </View>
            ) : null}
            {type === "Expense" ? (
              <ScrollView horizontal>
                <View
                  style={{
                    backgroundColor: Colors.white,
                    flex: 1,
                  }}
                >
                  <FlatList
                    data={flatListData}
                    keyExtractor={(item: any, index: any) => index.toString()}
                    renderItem={renderCell}
                    initialNumToRender={35}
                    maxToRenderPerBatch={20}
                    updateCellsBatchingPeriod={50}
                    removeClippedSubviews={true}
                    onEndReachedThreshold={0.1}
                    contentContainerStyle={{ paddingBottom: 150 }}
                    scrollEnabled={false}
                  />
                </View>
              </ScrollView>
            ) : null}
            {/* {type === "RoleCommission" ? (
              <View style={styles.subContainer}>
                <FlatList
                  data={roleCommissionDetail}
                  keyExtractor={(item: any) => item.name}
                  renderItem={renderRoleCommissionDetails}
                  ItemSeparatorComponent={() => (
                    <View style={{ marginVertical: 2 }} />
                  )}
                  scrollEnabled={false}
                />
              </View>
            ) : null} */}
            {type !== "Expense" ? (
              <View style={styles.subContainer}>
                <View
                  style={[
                    styles.itemView,
                    {
                      backgroundColor: Colors.white,
                      padding: 12,
                    },
                  ]}
                >
                  <Text style={[styles.itemText, { color: Colors.black }]}>
                    {"NET AMOUNT\nปริมาณสุทธิ"}
                  </Text>
                  <Text
                    style={[styles.itemCommission, { color: Colors.black }]}
                  >{`฿ ${
                    type === "Location"
                      ? total.toFixed(0)
                      : type === "RoleCommission"
                      ? roleCommissionDetailTotal
                      : 0
                  }`}</Text>
                </View>
              </View>
            ) : null}
          </ScrollView>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.brownDark,
  },
  subContainer: {
    padding: 10,
    //flex: 1
  },
  back: {
    color: Colors.white,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 18,
    textAlign: "center",
    alignSelf: "center",
    paddingLeft: 15,
  },
  title: {
    color: Colors.yellow,
    fontFamily: Fonts.Regular_GildaDisplay,
    textAlign: "center",
    alignSelf: "center",
  },
  itemView: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 3,
  },
  itemText: {
    color: Colors.yellow,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 13,
    flex: 1,
    alignSelf: "center",
    textAlignVertical: "center",
  },
  itemCost: {
    color: Colors.white,
    fontFamily: Fonts.SemiBold_KumbhSans,
    fontSize: 16,
    alignSelf: "center",
    textAlignVertical: "center",
  },
  itemCommission: {
    color: Colors.redCost,
    fontFamily: Fonts.SemiBold_KumbhSans,
    fontSize: 16,
    alignSelf: "center",
    textAlignVertical: "center",
  },
  backTitle: {
    justifyContent: "space-between",
    flexDirection: "row",
    flex: 1,
  },
  table: {
    borderWidth: 2,
    borderColor: Colors.black,
  },
  table2: {
    borderWidth: 1,
    borderColor: Colors.black,
  },
  head: {
    height: 70,
    backgroundColor: Colors.white,
  },
  tableText: {
    margin: 6,
    textAlign: "center",
    color: Colors.black,
    fontFamily: Fonts.Medium_KumbhSans,
  },
  rowText: {
    textAlign: "center",
    color: Colors.black,
    paddingVertical: 5,
    fontFamily: Fonts.Regular_KumbhSans,
  },
  dateView: {
    backgroundColor: Colors.dashBoardDateBackGround,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 5,
    paddingBottom: 25,
    paddingLeft: 5,
    paddingRight: 5,
  },
  dateTitle: {
    fontSize: 18,
    color: Colors.yellow,
    fontFamily: Fonts.Medium_KumbhSans,
    textAlign: "center",
    paddingBottom: 5,
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateTitleStyle: {
    color: Colors.black,
    fontSize: 20,
    fontFamily: Fonts.Regular_KumbhSans,
    alignSelf: "center",
  },
  dateStyle: {
    height: 38,
    borderColor: Colors.black,
    borderWidth: 1,
    justifyContent: "center",
    width: 130,
    borderRadius: 10,
    backgroundColor: Colors.white,
  },
  button: {
    height: 38,
    backgroundColor: Colors.black,
    borderColor: Colors.yellow,
    borderWidth: 2,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    width: 100,
  },
});
export default DayBookItemWise;
