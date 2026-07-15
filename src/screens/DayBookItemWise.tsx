import React, { useState, useEffect } from "react";
import { Colors, Fonts, Screen } from "../constant/appConstants";
import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  BackHandler,
  TextInput,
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
import ModalView from "components/ModalView";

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

  const [rawExpensesData, setRawExpensesData] = useState<any[]>([]);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExpenseHead, setSelectedExpenseHead] = useState<string | null>(null);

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

  const processExpenseData = async (rawData: any[], filterHead: string | null) => {
    const filtered = filterHead
      ? rawData.filter((d: any) => d.name === filterHead)
      : rawData;
    if (filtered.length > 0) {
      const result = await parseTableData(filtered);
      const totalRow = await getCalculation(result);
      setExpensesDetail([...result, totalRow]);
    } else {
      setExpensesDetail([]);
    }
  };

  const getExpenses = async (start: any, end: any) => {
    const dateWiseJson = {
      bookingFrom: start,
      bookingTo: end,
    };

    const result: any = await getExpensesDetail(dateWiseJson);

    if (result.data.success) {
      const data = result.data.expensesDetail;
      setRawExpensesData(data);
      console.log('====data===', JSON.stringify(data));
      if (data.length > 0) {
        await processExpenseData(data, selectedExpenseHead);
      } else {
        setExpensesDetail([]);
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
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              activeOpacity={0.5}
              style={{ flexDirection: 'row', paddingLeft: 5 }}
              onPress={() => navigation.goBack()}
            >
              <Image
                source={require('../assets/image/back.png')}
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
        <View style={{ alignSelf: 'center', paddingTop: 28 }}>
          <Button
            text="Show"
            style={styles.button}
            onPress={async () => {
              if (type === 'Location' && data) {
                getPaymentList(data.locationId, startDate, endDate);
              } else if (type === 'Expense') {
                getExpenses(startDate, endDate);
              } else if (type === 'RoleCommission' && data) {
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
            {type === 'Location' ? (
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
            {type === 'Expense' ? (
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
            {type !== 'Expense' ? (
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
                    {'NET AMOUNT\nปริมาณสุทธิ'}
                  </Text>
                  <Text
                    style={[styles.itemCommission, { color: Colors.black }]}
                  >{`฿ ${
                    type === 'Location'
                      ? total.toFixed(0)
                      : type === 'RoleCommission'
                      ? roleCommissionDetailTotal
                      : 0
                  }`}</Text>
                </View>
              </View>
            ) : null}
          </ScrollView>
        )}
      </View>

      {type === 'Expense' && (
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.7}
          onPress={() => setFilterModalVisible(true)}
        >
          <Text style={{ fontSize: 20 }}>🔍</Text>
          {selectedExpenseHead && <View style={styles.fabBadge} />}
        </TouchableOpacity>
      )}

      <ModalView
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        height={Screen.hp(70)}
        width={Screen.wp(90)}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Expense Head</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Type expense..."
            placeholderTextColor={Colors.yellow}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <FlatList
            data={rawExpensesData
              .filter(
                (item, idx, arr) =>
                  arr.findIndex(d => d.name === item.name) === idx,
              )
              .filter(item =>
                searchQuery
                  ? item.name
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase()) ||
                    item.particulars
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase())
                  : true,
              )}
            keyExtractor={(item: any) => item.name}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                style={[
                  styles.filterItem,
                  selectedExpenseHead === item.name && styles.filterItemActive,
                ]}
                onPress={() => {
                  setSelectedExpenseHead(item.name);
                  setFilterModalVisible(false);
                  processExpenseData(rawExpensesData, item.name);
                }}
              >
                <Text style={styles.filterItemName}>{item.name}</Text>
                <Text style={styles.filterItemParticulars}>
                  {item.particulars}
                </Text>
              </TouchableOpacity>
            )}
          />
          {selectedExpenseHead && (
            <TouchableOpacity
              style={styles.clearFilterBtn}
              onPress={() => {
                setSelectedExpenseHead(null);
                setSearchQuery('');
                setFilterModalVisible(false);
                processExpenseData(rawExpensesData, null);
              }}
            >
              <Text style={styles.clearFilterText}>Clear Filter</Text>
            </TouchableOpacity>
          )}
        </View>
      </ModalView>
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
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.yellow,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  fabBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.red,
  },
  modalContent: {
    flex: 1,
    width: "100%",
    padding: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.yellow,
    textAlign: "center",
    marginBottom: 12,
    fontFamily: Fonts.Medium_KumbhSans,
  },
  searchInput: {
    height: 40,
    borderColor: Colors.yellow,
    borderWidth: 1,
    borderRadius: 8,
    color: Colors.white,
    paddingHorizontal: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  filterItem: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  filterItemActive: {
    backgroundColor: "#333",
    borderRadius: 6,
  },
  filterItemName: {
    color: Colors.yellow,
    fontSize: 15,
    fontWeight: "600",
    fontFamily: Fonts.Medium_KumbhSans,
  },
  filterItemParticulars: {
    color: Colors.white,
    fontSize: 12,
    marginTop: 2,
    fontFamily: Fonts.Regular_KumbhSans,
  },
  clearFilterBtn: {
    marginTop: 10,
    paddingVertical: 10,
    backgroundColor: Colors.red,
    borderRadius: 8,
    alignItems: "center",
  },
  clearFilterText: {
    color: Colors.white,
    fontWeight: "700",
    fontSize: 14,
  },
});
export default DayBookItemWise;
