import React, {ReactElement} from 'react';
import {View, Modal, StyleSheet} from 'react-native';
import {Colors} from '../constant/appConstants';
import Button from './Button';

type AlertProps = {
  isVisible?: boolean;
  onClose: () => void;
  onReserve?: () => void;
  messageProps?: ReactElement<any>;
  closeTitle?: string;
  doneTitle?: string;
};

const AlertBox = ({
  isVisible,
  onClose,
  onReserve,
  messageProps,
  closeTitle,
  doneTitle,
}: AlertProps) => {
  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={isVisible}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {messageProps}
          <View style={styles.buttonView}>
            {closeTitle ? (
              <Button
                text={closeTitle}
                style={styles.button}
                onPress={onClose}
              />
            ) : null}
            {doneTitle ? (
              <Button
                text={doneTitle}
                style={[styles.button, {marginLeft: 25}]}
                onPress={onReserve}
              />
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.blackTransparent,
  },
  modalContent: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonView: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    borderColor: Colors.black,
    borderWidth: 1,
    padding: 5,
    borderRadius: 5,
  },
});

export default AlertBox;
