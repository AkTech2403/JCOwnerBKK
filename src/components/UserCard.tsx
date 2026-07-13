import { Colors } from "constant/appConstants";
import React from "react";
import { View } from "react-native";

const UserCard = ({ children }: { children: React.JSX.Element }) => {
  return (
    <View
      style={{
        backgroundColor: Colors.dashBoardDateBackGround
      }}
    >
      <View
        style={{
          padding: 20,
          paddingTop: 10,
          paddingBottom: 10,
          borderWidth: 1,
          borderColor: Colors.black,
          marginTop: 5,
          backgroundColor: Colors.white
        }}
      >
        {children}
      </View>
    </View>
  );
};

export default UserCard;
