import moment from 'moment';
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import FileList from './FileList';
import {Colors, Fonts, Screen} from 'constant/appConstants';

type EventItemProps = any & {
  item: any;
  openModal: (data: any) => void;
};

const EventItem = (props: EventItemProps) => {
  const {item, openModal} = props;

  return (
    <View style={s.content}>
      <View style={s.rowCenterSpaceBetween}>
        <Text style={s.textRegular}>{item.eventTitle}</Text>
        <Text style={s.textRegular}>
          {item.eventDate ? moment(item.eventDate).format('DD/MM/YYYY') : ''}
        </Text>
      </View>
      {item.fileList.length > 0 ? (
        <FileList
          item={item}
          openModal={(data: any) => {
            openModal(data);
          }}
        />
      ) : (
        <View style={s.scrollStyle} />
      )}
    </View>
  );
};
const s = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 25,
    marginTop: 20,
  },
  contentContainer: {
    flex: 1,
  },
  imgStyle: {
    width: '100%',
    height: '100%',
  },
  scrollStyle: {
    flex: 1,
    marginBottom: Screen.hp(20),
  },
  rowCenterSpaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  textRegular: {
    fontFamily: Fonts.Regular_Koulen,
    fontSize: 16,
    color: Colors.yellow,
  },
});

export default EventItem;
