import React from 'react';
import {Colors, Fonts, Screen} from 'constant/appConstants';
import {
  StyleSheet,
  View,
  Modal as ModalView,
  TouchableWithoutFeedback,
  Text,
  TouchableOpacity,
} from 'react-native';

type Props = any & {
  visible: boolean;
  children: any;
  onClose: () => void;
  title: string;
  positiveText: string;
  negativeText: string;
  onNegativePress: () => void;
  onPositivePress: () => void;
  childrenStyle: any;
  style: any;
};
const PopUp = ({
  visible,
  children,
  onClose,
  title,
  positiveText,
  negativeText,
  onNegativePress,
  onPositivePress,
  childrenStyle,
  style,
}: Props) => {
  return (
    <ModalView
      transparent={true}
      animationType={'fade'}
      visible={visible}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalBackground}>
          <View style={[styles.ViewWrapper, {...style}]}>
            <View style={styles.title}>
              <Text style={styles.titleText}>{title}</Text>
            </View>
            <View style={childrenStyle}>{children}</View>
            <View style={styles.bottom}>
              {negativeText ? (
                <TouchableOpacity
                  style={styles.bottomView}
                  onPress={onNegativePress}>
                  <Text style={[styles.bottomText, {opacity: 0.7, color:Colors.red}]}>
                    {negativeText}
                  </Text>
                </TouchableOpacity>
              ) : null}
              <TouchableOpacity
                style={styles.bottomView}
                onPress={onPositivePress}>
                <Text style={styles.bottomText}>{positiveText}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00000099',
  },
  ViewWrapper: {
    backgroundColor: Colors.modalBackground,
    elevation: 2,
    //height: Screen.wp(99),
    width: Screen.wp(86),
    borderRadius: 5,
    display: 'flex',
    borderColor: Colors.yellow,
    borderWidth: 3,
    //flex: 0.8,
  },
  title: {
    backgroundColor: Colors.black,
    height: 63,
    justifyContent: 'center',
    borderBottomColor: Colors.selectPhotoSubText,
    borderBottomWidth: 1,
  },
  titleText: {
    fontFamily: Fonts.Regular_Koulen,
    fontSize: 26,
    color: Colors.white,
    paddingLeft: 15,
  },
  bottom: {
    backgroundColor: Colors.black,
    height: 63,
    borderTopColor: Colors.selectPhotoSubText,
    borderTopWidth: 1,
    flexDirection: 'row',
  },
  bottomText: {
    fontFamily: Fonts.Regular_Koulen,
    fontSize: 26,
    color: Colors.yellow,
    textAlign: 'center',
    alignSelf: 'center',
  },
  bottomView: {
    flex: 1,
    alignSelf: 'center',
  },
});

export default PopUp;
