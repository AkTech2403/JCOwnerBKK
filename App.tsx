import * as React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import {
  AdvanceBooking,
  AppLinks,
  AuthScreen,
  ChangePassword,
  CurrentStatus,
  DayBook,
  DayBookItemWise,
  DrawerScreen,
  Home,
  Login,
  SplashScreen,
  StockReport
} from "./src/screens";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";
import { persistor, store } from "./src/store";
import { Platform, StatusBar } from "react-native";
import { Colors } from "./src/constant/appConstants";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

type AppStackParamList = {
  Home: undefined;
  HomeScreen: undefined;
  DayBook: undefined;
  Login: undefined;
  Auth: undefined;
  DayBookItemWise: undefined;
  StockReport: undefined;
  AdvanceBooking: undefined;
  CurrentStatus: undefined;
  ChangePassword: undefined;
  AppLinks: undefined;
};

const Stack = createStackNavigator<AppStackParamList>();
const Drawer = createDrawerNavigator();

const StackNavigator = () => (
  <Stack.Navigator
    /* screenOptions={{
      presentation: "transparentModal"
    }} */
    screenOptions={{
      gestureEnabled: false
    }}
  >
    <Stack.Screen
      name='Auth'
      component={AuthScreen}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='Login'
      component={Login}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='Home'
      component={Home}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='DayBook'
      component={DayBook}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='DayBookItemWise'
      component={DayBookItemWise}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='StockReport'
      component={StockReport}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='AdvanceBooking'
      component={AdvanceBooking}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='CurrentStatus'
      component={CurrentStatus}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='ChangePassword'
      component={ChangePassword}
      options={{
        headerShown: false
      }}
    />
    <Stack.Screen
      name='AppLinks'
      component={AppLinks}
      options={{
        headerShown: false
      }}
    />
  </Stack.Navigator>
);

const DrawerNavigator = () => (
  <Drawer.Navigator
    drawerContent={(props) => <DrawerScreen props={props} {...props} />}
    screenOptions={{
      headerShown: false,
    }}
    backBehavior='history'
  >
    <Drawer.Screen
      name='HomeScreen'
      component={StackNavigator}
      options={{
        headerShown: false,
      }}
    />
  </Drawer.Navigator>
);

function App() {
  const [splashVisible, setSplashVisible] = React.useState(true);

  React.useEffect(() => {
    // Simulate a delay for the splash screen
    setTimeout(() => {
      setSplashVisible(false);
    }, 2000);
  }, []);

  return (
    <>
      {splashVisible ? (
        <SplashScreen />
      ) : (
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <NavigationContainer>
              <SafeAreaView style={{ flex: 1, backgroundColor: Colors.brown }}>
                {Platform.OS === "android" ? (
                  <StatusBar backgroundColor={Colors.brown} />
                ) : null}
                {/* <StackNavigator /> */}
                <DrawerNavigator />
              </SafeAreaView>
            </NavigationContainer>
          </PersistGate>
        </Provider>
      )}
    </>
  );
}

export default App;
