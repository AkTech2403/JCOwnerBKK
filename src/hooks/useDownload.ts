import { Platform, PermissionsAndroid } from "react-native";
import RNFetchBlob from "react-native-blob-util";
import useToast from "./useToast";

const useDownload = () => {
  const { showSuccess } = useToast();

  const actualDownload = (fileName: string, fileData: string) => {
    const { dirs } = RNFetchBlob.fs;
    const dirToSave =
      Platform.OS === "ios" ? dirs.DocumentDir : dirs.DownloadDir;
    const configfb = {
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        mediaScannable: true,
        title: fileName,
        path: `${dirs.DownloadDir}/${fileName}`,
      },
      useDownloadManager: true,
      notification: true,
      mediaScannable: true,
      title: fileName,
      path: `${dirToSave}/${fileName}`,
    };
    const configOptions = Platform.select({
      ios: configfb,
      android: configfb,
    });

    RNFetchBlob.config(configOptions || {});
    RNFetchBlob.fs.writeFile(configfb.path, fileData.split(",")[1], "base64");
    if (Platform.OS === "ios") {
      RNFetchBlob.ios.previewDocument(configfb.path);
    }
    showSuccess(`File downloaded`);
  };

  const downloadFile = async (fileName: string, fileData: string) => {
    if (Platform.OS === "ios") {
      actualDownload(fileName, fileData);
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          actualDownload(fileName, fileData);
        } else {
          console.log("please grant permission");
        }
      } catch (err) {
        console.log("display error", err);
      }
    }
  };

  return {
    downloadFile,
  };
};

export default useDownload;
