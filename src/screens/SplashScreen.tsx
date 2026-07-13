import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Platform,
  ImageBackground,
} from 'react-native';
import {Colors} from 'constant/appConstants';

const localBgImagePath = require('../assets/image/jc_bg.jpg');
const localSplashImagePath = require('../assets/image/splash_screen.gif');

const SplashScreen = () => {
  return (
    <>
      {Platform.OS === 'android' ? (
        <StatusBar barStyle="dark-content" backgroundColor={Colors.black} />
      ) : null}
      <ImageBackground source={localBgImagePath} style={styles.container}>
        <View style={styles.circleContainer}>
          <ImageBackground
            source={localSplashImagePath}
            style={styles.circle}
          />
        </View>
      </ImageBackground>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: Colors.black,
  },
  circleContainer: {
    position: 'absolute',
    transform: [{translateX: 50}, {translateY: 50}],
    borderRadius: 150,
    borderWidth: 10,
    borderColor: '#EDD68E',
    boxShadow: '0 5px 15px rgba(6, 6, 6, 0.35)',
    height: 300,
    width: 300,
    overflow: 'hidden',
    top: '25%',
  },
  circle: {
    flex: 1,
    resizeMode: 'cover',
  },
});

export default SplashScreen;
