import React from 'react';
import {View, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import ProgressiveImage from './ProgressiveImage';
import {ImagePreURL, Screen} from 'constant/appConstants';

type FileListProps = any & {
  item: any;
  openModal: (data: any) => void;
};

const FileList = (props: FileListProps) => {
  const {item, openModal} = props;

  return (
    <FlatList
      data={item.fileList}
      keyExtractor={key => key.fileUrl}
      numColumns={3}
      style={s.contentContainer}
      contentContainerStyle={s.flexWrap}
      renderItem={data => {
        return (
          <View style={s.ImageView1}>
            <TouchableOpacity onPress={() => openModal(item.fileList)}>
              <ProgressiveImage
                thumbnailSource={{
                  uri: `${ImagePreURL}${data.item.fileUrl}`,
                }}
                source={{uri: `${ImagePreURL}${data.item.fileUrl}`}}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>
        );
      }}
    />
  );
};
const s = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 25,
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
  flexWrap: {
    flex: 1,
  },
  ImageView1: {
    width: (Screen.width - 55) / 3,
    height: (Screen.width - 55) / 3,
    padding: 5,
  },
});

export default FileList;
