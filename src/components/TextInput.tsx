import React from 'react';
import {Colors, Fonts} from 'constant/appConstants';
import {View, StyleSheet, Text, TextInput as Input} from 'react-native';

type TextInputProps = any & {
  innerRef: any;
  errorText: string;
  autoCompleteType?: boolean;
  title: string;
  onPress: () => void;
  containerStyle: any;
  placeholderStyle: any;
  height: number;
};

export default function TextInput({
  innerRef,
  errorText,
  autoCompleteType = false,
  title,
  containerStyle,
  onPress,
  placeholderStyle,
  height,
  ...props
}: TextInputProps): JSX.Element {
  return (
    <View style={[styles.container, {...containerStyle}]}>
      {title ? <Text style={styles.textRegular}>{title}</Text> : null}
      <Input
        ref={innerRef}
        style={
          placeholderStyle
            ? [styles.input, {fontSize: 14}]
            : [styles.input, {height: height ? height : 50}]
        }
        selectionColor={Colors.black}
        underlineColor="transparent"
        autoCompleteType={autoCompleteType}
        onChangeText={onPress}
        placeholderTextColor={Colors.selectPhotoSubText}
        {...props}
      />
      {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 10,
  },
  input: {
    borderWidth: 1,
    width: '100%',
    paddingHorizontal: 14,
    color: Colors.black,
    backgroundColor: Colors.white,
    borderRadius: 10,
    fontFamily: Fonts.Regular_KumbhSans,
    fontSize: 18,
    height: 50,
  },
  error: {
    fontSize: 13,
    color: Colors.red,
    paddingTop: 8,
  },
  textRegular: {
    color: Colors.black,
    fontSize: 14,
  },
});
