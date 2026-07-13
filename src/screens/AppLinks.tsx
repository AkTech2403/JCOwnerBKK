import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
  BackHandler,
  FlatList,
  Share,
  Alert,
  Linking
} from "react-native";
import React, { useEffect, useState } from "react";
import StaticHeader from "components/StaticHeader";
import { Colors, Fonts } from "constant/appConstants";
import { useGetMobileAppListMutation } from "services/modules/dashboard";
import { formatDisplayDate } from "utils/helpers/dateHelper";

interface Props {
  navigation: any;
  route: any;
}

const AppLinks: React.FC<Props> = ({ navigation, route }) => {
  const [links, setLinks] = useState([]);

  const [getMobileAppList] = useGetMobileAppListMutation();

  const getLinks = async () => {
    try {
      const result: any = await getMobileAppList({});
      if (result.data.success) {
        setLinks(result.data.appList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getLinks();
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

  const onShare = async (appName: string, url:string) => {
    try {
      await Share.share({
        message:
          `${appName} \n\n${url}`
      });
    } catch (error: any) {
      Alert.alert(error.message);
    }
  };

  const AndroidLink = (props: any) => {
    const { data } = props;
    return (
      <View style={styles.linkView}>
        <Image
          source={require("../assets/image/android.png")}
          style={styles.icon}
          resizeMode='contain'
        />
        <View style={{ flex: 1, paddingHorizontal: 5 }}>
          <TouchableOpacity
            style={styles.urlView}
            onPress={() => Linking.openURL(data.playStoreUrl)}
          >
            <Text style={styles.urlText}>{data.playStoreUrl}</Text>
          </TouchableOpacity>
          <View
            style={{
              paddingTop: 5,
              flexDirection: "row"
            }}
          >
            <Text style={styles.versionText}>
              Version:{" "}
              <Text style={styles.versionTextBold}>{data.androidVersion}</Text>
            </Text>
            <Text style={[styles.versionText, { paddingLeft: 20 }]}>
              Last Published on:{" "}
              <Text style={styles.versionTextBold}>
                {formatDisplayDate(data.androidPublishedOn)}
              </Text>
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => onShare(data.name, data.playStoreUrl)}>
          <Image
            source={require("../assets/image/share.png")}
            style={styles.icon}
            resizeMode='contain'
          />
        </TouchableOpacity>
      </View>
    );
  };

  const IOSLink = (props:any)=>{
    const { data } = props;
    return (
      <View style={styles.linkView}>
        <Image
          source={require("../assets/image/ios.png")}
          style={styles.icon}
          resizeMode='contain'
        />
        <View style={{ flex: 1, paddingHorizontal: 5 }}>
          <TouchableOpacity
            style={styles.urlView}
            onPress={() => Linking.openURL(data.appStoreUrl)}
          >
            <Text style={styles.urlText}>{data.appStoreUrl}</Text>
          </TouchableOpacity>
          <View style={{ paddingTop: 5, flexDirection: "row" }}>
            <Text style={styles.versionText}>
              Version:{" "}
              <Text style={styles.versionTextBold}>{data.iosVersion}</Text>
            </Text>
            <Text style={[styles.versionText, { paddingLeft: 20 }]}>
              Last Published on:{" "}
              <Text style={styles.versionTextBold}>
                {formatDisplayDate(data.iosPublishedOn)}
              </Text>
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => onShare(data.name, data.appStoreUrl)}>
          <Image
            source={require("../assets/image/share.png")}
            style={styles.icon}
            resizeMode='contain'
          />
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }: any) => (
    <View style={styles.itemView}>
      <Text style={styles.itemHeader}>{item.name}</Text>
      <View style={{ paddingTop: 10 }}>
        <IOSLink data={item} />
        <View style={{ paddingTop: 10 }}>
          <AndroidLink data={item} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StaticHeader title='APP LINKS' />
      <View style={styles.subContainer}>
        <TouchableOpacity
          activeOpacity={0.5}
          style={{ flexDirection: "row", paddingLeft: 5 }}
          onPress={() => navigation.goBack()}
        >
          <Image
            source={require("../assets/image/back.png")}
            style={{ height: 25, width: 25 }}
            resizeMode='contain'
          />
          <Text style={styles.back}>Back</Text>
        </TouchableOpacity>

        <View style={{ paddingTop: 15 }}>
          <FlatList
            data={links}
            keyExtractor={(item: any) => item.name}
            renderItem={renderItem}
            ItemSeparatorComponent={() => (
              <View style={{ marginVertical: 5 }} />
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.brownDark
  },
  subContainer: {
    padding: 15,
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
    backgroundColor: Colors.white,
    borderRadius: 5,
    padding: 10
  },
  itemHeader: {
    fontSize: 24,
    fontFamily: Fonts.Bold_KumbhSans,
    color: Colors.black
  },
  icon: {
    height: 35,
    width: 35,
    marginTop: 5
  },
  urlView: {
    height: 45,
    borderColor: Colors.black,
    borderWidth: 1
  },
  urlText: {
    fontSize: 16,
    fontFamily: Fonts.Regular_KumbhSans,
    color: Colors.black,
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  versionText: {
    fontSize: 12,
    fontFamily: Fonts.Regular_KumbhSans,
    color: Colors.black
  },
  versionTextBold: {
    fontSize: 12,
    fontFamily: Fonts.Bold_KumbhSans,
    color: Colors.black
  },
  linkView: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-between"
  }
});
export default AppLinks;
