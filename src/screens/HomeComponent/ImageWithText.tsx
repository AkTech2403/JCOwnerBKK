import {Colors, Screen} from 'constant/appConstants';
import React from 'react';
import {
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  View
} from 'react-native';

type ImageWithTextProps = {
  imageSource?: any;
  title?: any;
  textStyle?: any;
  onPress?: () => void;
};

const ImageWithText = ({
  imageSource,
  title,
  textStyle,
  onPress,
}: ImageWithTextProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <ImageBackground
        source={imageSource}
        imageStyle={styles.imageBackground}
        style={styles.imageBGStyle}
      >
        <View style={styles.view}>
          <Text style={textStyle}>{title?.toUpperCase()}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  imageBackground: {
    width: Screen.wp("94%"),
    height: 116,
    borderWidth: 1,
    borderColor: Colors.yellow,
    opacity: 0.3
  },
  imageBGStyle: {
    height: 116,
    marginLeft: 10,
    marginBottom: 10,
    marginRight: 10,
    padding: 12
  },
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});

export default ImageWithText;
