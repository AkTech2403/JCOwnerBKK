import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {Colors, Fonts} from 'constant/appConstants';
import ImageView from './ImageView';
import {Dropdown as DropdownElement} from 'react-native-element-dropdown';

type DropdownProps = {
  data?: any;
  setSelected?: any;
  placeholder?: string;
  selected?: any;
  errorText?: string;
};

const Dropdown = ({
  data,
  setSelected,
  placeholder,
  selected,
  errorText,
}: DropdownProps) => {
  return (
    <>
      <DropdownElement
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.placeholderStyle}
        itemTextStyle={[styles.placeholderStyle, {fontSize: 16}]}
        data={data}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        value={selected}
        onChange={setSelected}
        renderRightIcon={() => (
          <ImageView
            source={require('../assets/image/dropdown_down.png')}
            style={styles.rightIcon}
          />
        )}
      />
      {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
    </>
  );
};

const styles = StyleSheet.create({
  dropdown: {
    height: 50,
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: Colors.white,
  },
  placeholderStyle: {
    color: Colors.black,
    fontSize: 18,
    fontFamily: Fonts.Regular_KumbhSans,
  },
  rightIcon: {
    height: 11,
    width: 20,
    alignSelf: 'center',
  },
  error: {
    fontSize: 13,
    color: Colors.red,
    paddingLeft: 5,
  },
});

export default Dropdown;
