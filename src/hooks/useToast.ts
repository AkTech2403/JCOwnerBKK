import { Alert } from "react-native";

const useToast = (onClose?: () => void) => {
  const handleClose = () => {
    if (onClose) onClose();
  };

  const showSuccess = (message: string, title = "") => {
    Alert.alert(
      title ? title : "Success",
      message,
      [{ text: "OK", onPress: handleClose }],
      { cancelable: false }
    );
  };

  const showError = (message: string) => {
    Alert.alert("Warning !!", message);
  };

  return {
    showSuccess,
    showError,
  };
};

export default useToast;
