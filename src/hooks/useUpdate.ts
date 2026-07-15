import {useCallback} from 'react';
import {Alert, BackHandler, Linking, Platform} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {getBundleId} from 'react-native-device-info';
import {dashboardApi} from 'services/modules/dashboard';

const getAppUrl = (): string => {
  if (Platform.OS === 'ios') {
    return `https://apps.apple.com/us/app/jc-owner/id6475303393`;
  } else {
    return `https://play.google.com/store/apps/details?id=${getBundleId()}`;
  }
};

const useUpdate = () => {
  const [verifyAppVersion] =
    dashboardApi.endpoints.verifyAppVersion.useMutation();

  const checkVersion = async () => {
    const {isLatestVersion} = await verifyAppVersion(null).unwrap();
    if (!isLatestVersion) {
      Alert.alert(
        'Please update',
        'You will have to update your app to the latest version to continue using.',
        [
          {
            text: 'Update',
            onPress: () => {
              BackHandler.exitApp();
              Linking.openURL(getAppUrl());
            },
          },
        ],
      );
    }
  };

  useFocusEffect(
    useCallback(() => {
      //checkVersion();
      return () => {};
    }, []),
  );

  return {};
};

export default useUpdate;
