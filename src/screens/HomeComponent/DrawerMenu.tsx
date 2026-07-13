import React from "react";
import { Colors, Fonts } from "constant/appConstants";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import ImageView from "components/ImageView";

interface DrawerMenuProps {
  source?: any;
  title?: string;
  subTitle?: string;
  onPress?: () => void;
}

const DrawerMenu = ({ source, title, subTitle, onPress }: DrawerMenuProps) => {
  return (
    <TouchableOpacity style={styles.view} onPress={onPress}>
      <ImageView source={source} style={styles.image} />
      <View style={styles.subView}>
        <Text style={styles.title}>{title?.toUpperCase()}</Text>
        {subTitle ? (
          <Text style={[styles.title, { paddingTop: 3 }]}>{subTitle}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  view: {
    flexDirection: "row",
    padding: 12
  },
  image: {
    height: 45,
    width: 45
  },
  title: {
    color: Colors.yellow,
    fontFamily: Fonts.Medium_KumbhSans,
    fontSize: 12
  },
  subView: {
    paddingLeft: 10,
    alignSelf: "center"
  }
});

export default DrawerMenu;
