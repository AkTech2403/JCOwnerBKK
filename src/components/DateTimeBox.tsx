import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import DateTimePicker from './DateTimePicker';
import {formatDisplayDate, formatTime} from '../utils/helpers/dateHelper';
import {Colors, Fonts} from '../constant/appConstants';

type DateTimeBoxProps = any & {
  eventData: any;
  onDateSelect: (data: any) => void;
  dateStyle: any;
  textStyle: any;
  textTitle: string;
  container: any;
  isButton: boolean;
  minimumDate: Date;
  placeHolder?: string;
  mode?: string;
  selectedColor?: string;
};

const DateTimeBox = (props: DateTimeBoxProps) => {
  const {
    eventData,
    onDateSelect,
    dateStyle,
    textStyle,
    textTitle,
    container,
    isButton,
    minimumDate,
    placeHolder,
    mode,
    selectedColor,
  } = props;
  const [visible, setVisible] = useState<boolean>(false);

  const selectDate = () => {
    setVisible(true);
  };

  const handleCancel = () => {
    setVisible(false);
  };

  const handleConfirm = (date: any) => {
    onDateSelect(date);
    setVisible(false);
  };
  return (
    <View style={container}>
      <Text style={textStyle} onPress={isButton && selectDate}>
        {textTitle}
      </Text>
      <TouchableOpacity style={dateStyle} onPress={selectDate}>
        <Text style={[s.text, {color: selectedColor}]}>
          {eventData
            ? mode === 'time'
              ? formatTime(eventData)
              : formatDisplayDate(eventData)
            : placeHolder}
        </Text>
      </TouchableOpacity>
      {visible && (
        <DateTimePicker
          isVisible={visible}
          mode={mode ? mode : 'date'}
          minimumDate={minimumDate}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </View>
  );
};

const s = StyleSheet.create({
  text: {
    color: Colors.black,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: Fonts.Regular_KumbhSans,
  },
});

export default DateTimeBox;
