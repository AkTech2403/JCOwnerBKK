import {Colors, Fonts} from 'constant/appConstants';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type HeaderProps = {
  title?: string;
  color?: string;
  fontWeight?: string;
  fontSize?: number;
};

const Header = ({title, color, fontWeight, fontSize}: HeaderProps) => {
  return (
    <View style={styles.view}>
      <Text
        style={[
          styles.text,
          {
            color: color ? color : Colors.yellow,
            fontWeight: fontWeight,
            fontSize: fontSize ? fontSize : 22,
          },
        ]}>
        {title?.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    padding: 10,
    alignSelf: 'center',
  },
  text: {
    fontFamily: Fonts.Regular_GildaDisplay,
  },
});
export default Header;
