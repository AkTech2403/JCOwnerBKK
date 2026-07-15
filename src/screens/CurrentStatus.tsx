import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  BackHandler,
} from "react-native";
import React, { useRef, useEffect, useState } from "react";
import { Colors } from "constant/appConstants";
import StaticHeader from "components/StaticHeader";
import {
  WebView as RNWebView,
  WebViewMessageEvent,
} from "react-native-webview";
import { useSelector } from "react-redux";
import useSilentLoginHook from "../hooks/useSilentLoginHook";
import useDownload from "../hooks/useDownload";

interface Props {
  navigation: any;
}

const CurrentStatus: React.FC<Props> = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [refresherEnabled, setEnableRefresher] = useState(true);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const { downloadFile } = useDownload();

  const webViewRef = useRef<RNWebView | null>(null);

  const getAPIStatusCode = useSelector((state: any) => state.response.status);
  useSilentLoginHook(getAPIStatusCode);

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

  /* const wait = (timeout: any) => {
    return new Promise((resolve) => {
      setTimeout(resolve, timeout);
    });
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    webViewRef.current.reload();
    wait(2000).then(() => setRefreshing(false));
  }, [refreshing]);

  const WEBVIEW = (height: any) => ({
    width: "100%",
    height
  });

  const onWebViewMessage = (e: any) => {
    const { data } = e.nativeEvent;

    try {
      const { scrollTop } = JSON.parse(data);
      setRefreshing(scrollTop === 0);
    } catch (error) {}
  };
 */
  const INJECTED_JS = `
  window.onscroll = function() {
    window.ReactNativeWebView.postMessage(
      JSON.stringify({
        scrollTop: document.documentElement.scrollTop || document.body.scrollTop
      }),
    )
  }
`;

  const triggerRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  useEffect(() => {
    if (refreshing) {
      triggerRefresh();
    }
  }, [refreshing]);

  const handleScroll = (event: any) => {
    const yOffset = Number(event.nativeEvent.contentOffset.y);
    if (yOffset === 0) {
      setEnableRefresher(true);
    } else {
      setEnableRefresher(false);
    }
  };

  const onExport = ({ nativeEvent: { data } }: WebViewMessageEvent) => {
    try {
      if (data) {
        const { fileData, fileName } = JSON.parse(data);
        downloadFile(fileName, fileData);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <StaticHeader title={'Reports'} />
      <ScrollView
        style={{ flex: 1, height: '100%' }}
        onLayout={e => setScrollViewHeight(e.nativeEvent.layout.height)}
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            enabled={refresherEnabled}
            onRefresh={() => {
              triggerRefresh();
              webViewRef?.current?.reload();
            }}
            tintColor="transparent"
            colors={['transparent']}
            style={{ backgroundColor: 'transparent' }}
          />
        }
      >
        <RNWebView
          source={{
            uri: 'https://admin-bkk.clubjalwa.com/oPages/Default?OID=5a7b8c9d-1234-4567-89ab-cdef01234000',
          }}
          ref={webViewRef}
          onScroll={handleScroll}
          cacheEnabled={true}
          cacheMode="LOAD_DEFAULT"
          startInLoadingState={true}
          scalesPageToFit
          javaScriptEnabled={true}
          domStorageEnabled={true}
          setSupportMultipleWindows={false}
          pullToRefreshEnabled={true}
          //style={WEBVIEW(scrollViewHeight)}
          //onMessage={onWebViewMessage}
          //injectedJavaScript={INJECTED_JS}
          incognito={true}
          onMessage={onExport}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
export default CurrentStatus;
