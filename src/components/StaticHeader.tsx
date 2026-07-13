import React from 'react';
import {View, TouchableOpacity, StyleSheet, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ImageView from './ImageView';
import {Colors, Fonts} from 'constant/appConstants';

type StaticHeaderProps = {
  title: string;
};

const StaticHeader = ({ title }: StaticHeaderProps) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.view}>
      <TouchableOpacity
        style={styles.clubImage}
        onPress={() => navigation.navigate("Home")}
      >
        <ImageView
          source={require("../assets/image/logo.png")}
          style={styles.logo}
          resizeMode='contain'
        />
      </TouchableOpacity>
      {title ? <Text style={styles.title}>{title}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flexDirection: "row",
    height: 85,
    backgroundColor: Colors.brown,
    paddingHorizontal: 20
  },
  clubImage: {
    alignItems: "center",
    justifyContent: "center"
  },
  logo: {
    height: 70,
    width: 45
  },
  title: {
    color: Colors.yellow,
    fontFamily: Fonts.Regular_GildaDisplay,
    fontSize: 22,
    textAlignVertical: "center",
    flex: 1,
    textAlign: "right",
    alignSelf: "center"
  }
});
export default StaticHeader;
