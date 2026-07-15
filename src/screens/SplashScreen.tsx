import * as React from 'react';
import {
  ImageBackground,
  Image,
  Platform,
  StatusBar,
  View,
  StyleSheet,
  Dimensions,
} from 'react-native';

const {width, height} = Dimensions.get('window');
const CIRCLE_SIZE = Math.min(width, height) * 0.75;

function SplashScreen(): React.JSX.Element {
  return (
    <>
      {Platform.OS === 'android' ? (
        <StatusBar barStyle="dark-content" backgroundColor={'#000'} />
      ) : null}
      <ImageBackground
        source={require('../assets/image/jc_bg.jpg')}
        style={styles.container}
        resizeMode="cover"
      >
        <View style={styles.centerWrapper}>
          <View style={styles.circleContainer}>
            <Image
              source={require('../assets/image/splash_screen.gif')}
              style={styles.circle}
              resizeMode="cover"
            />
          </View>
        </View>
      </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 8,
    borderColor: '#EDD68E',
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.35,
    shadowRadius: 15,
  },
  circle: {
    width: '100%',
    height: '100%',
  },
});

export default SplashScreen;
