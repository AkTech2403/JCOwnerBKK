import React from 'react';
import {Colors} from 'constant/appConstants';
import {View} from 'react-native';

type Props = any & {
  children: any;
};

export default function AppRoot({children}: Props) {
  return (
    <View style={{flex: 1, backgroundColor: Colors.black}}>
      <View style={{flex: 1}}>{children}</View>
    </View>
  );
}
