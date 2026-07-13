import { View, Text, StyleSheet, ScrollView, FlatList, BackHandler } from "react-native";
import React, { useEffect, useState } from "react";
import { useGetStockReportMutation } from "services/modules/dashboard";
import { Colors, Fonts, Screen } from "constant/appConstants";
import StaticHeader from "components/StaticHeader";
import { Table, Row, TableWrapper, Cell } from "react-native-table-component";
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
      `${data.product}`,
      `${data.purchase_Qty}`,
      `${data.sold_Qty}`,
      `${data.stock}`
    ])
  );
  return table_data;
};

const tableHead = ["Sr No", "Product", "P.Qty.", "Qty.Issued", "C.Stock"];

const widthArr = [
  Screen.wp("10%"),
  Screen.wp("33%"),
  Screen.wp("15%"),
  Screen.wp("22%"),
  Screen.wp("20%")
];

const StockReport: React.FC<Props> = ({ navigation, route }) => {
  const [stockListData, setStockListData] = useState<any>([]);
  const [getStockReport] = useGetStockReportMutation();
  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useSilentLoginHook(getAPIStatusCode);

  const getStock = async () => {
    const result: any = await getStockReport({});
    if (result.data.success) {
      const stock = result.data.stockList;
      const parse_result = await parseTableData(stock);
      setStockListData(parse_result);
    }
  };

  useEffect(() => {
    getStock();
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

  const getCalculation = (rowData: any) => {
    const columnsToTotal = [3];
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
    ...stockListData.map((cellData: any, index: any) => ({
      type: "row",
      cellData,
      index
    }))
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
                data={<Text style={styles.rowText}>{cellItem}</Text>}
              />
            ))}
          </TableWrapper>
        </Table>
      );
    }
  };
  return (
    <View style={styles.container}>
      <StaticHeader title={"Stock Report"} />

      <ScrollView horizontal>
        <View
          style={{
            backgroundColor: Colors.white,
            flex: 1
          }}
        >
          <FlatList
            data={flatListData}
            keyExtractor={(item: any, index: any) => index.toString()}
            renderItem={renderCell}
            windowSize={20}
            initialNumToRender={35}
            maxToRenderPerBatch={20}
            updateCellsBatchingPeriod={50}
            removeClippedSubviews={true}
            onEndReachedThreshold={0.1}
            scrollEnabled={true}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black
  },
  head: {
    height: 70,
    backgroundColor: Colors.white
  },
  tableText: {
    margin: 6,
    textAlign: "center",
    color: Colors.black,
    fontFamily: Fonts.Bold_KumbhSans,
    fontSize: 12
  },
  rowText: {
    textAlign: "center",
    color: Colors.black,
    paddingVertical: 5,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 12
  },
  table: {
    borderWidth: 2,
    borderColor: Colors.black
  },
  table2: {
    borderWidth: 1,
    borderColor: Colors.black
  }
});
export default StockReport;
