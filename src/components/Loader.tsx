import { Colors } from "constant/appConstants";
import React from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";

const Loader = () => {
  return (
    <View style={styles.view}>
      <ActivityIndicator size='large' color={Colors.yellow} />
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  }
});

export default Loader;
