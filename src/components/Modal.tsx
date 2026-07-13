import React from 'react';
import {Screen} from 'constant/appConstants';
import {
  StyleSheet,
  View,
  Modal as ModalView,
  TouchableWithoutFeedback,
} from 'react-native';

type Props = any & {
  visible: boolean;
  children: any;
  onClose: () => void;
};
const Modal = ({visible, children, onClose}: Props) => {
  return (
    <ModalView
      transparent={true}
      animationType={'fade'}
      visible={visible}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback style={{flex: 1}} onPress={onClose}>
        <View style={styles.modalBackground}>
          <View style={styles.ViewWrapper}>{children}</View>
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
    backgroundColor: '#00000040',
  },
  ViewWrapper: {
    backgroundColor: 'white',
    elevation: 2,
    height: Screen.wp(70),
    width: Screen.wp(86),
    borderRadius: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
});

export default Modal;
