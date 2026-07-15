import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
  Text,
  TextInput,
  TouchableOpacity,
  BackHandler,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {Colors, LocalStorage, LoginCred} from 'constant/appConstants';
import ImageView from 'components/ImageView';
import AlertBox from 'components/AlertBox';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useLoginMutation} from 'services/modules/dashboard';

const {height} = Dimensions.get('window');

interface Props {
  navigation: any;
}

const Login: React.FC<Props> = ({navigation}) => {
  const [pin, setPin] = useState({pin1: '', pin2: '', pin3: '', pin4: ''});
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);
  const [exitAlertVisible, setExitAlertVisible] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [login] = useLoginMutation();

  useEffect(() => {
    const backAction = () => {
      setExitAlertVisible(true);
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, []);

  const handleExitConfirm = useCallback(() => {
    BackHandler.exitApp();
  }, []);

  const handleLogin = async () => {
    const code = [pin.pin1, pin.pin2, pin.pin3, pin.pin4].join('');
    if (code.length < 3) {
      setError('Enter complete PIN');
      return;
    }
    setError('');
    setVisible(true);
    try {
      const result: any = await login({username: code, password: code});
      if (result.data?.success) {
        try {
          AsyncStorage.setItem(LocalStorage, result.data.token);
          AsyncStorage.setItem(LoginCred, JSON.stringify({username: code, password: code}));
        } catch (e) {
          console.log(e);
        }
        navigation.navigate('Home');
      } else {
        setError(result.error?.message || 'Login failed');
      }
    } catch (e) {
      setError('Something went wrong');
    } finally {
      setVisible(false);
    }
  };

  return (
    <>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.headerSection}>
          <ImageBackground
            source={require('../assets/image/login_background.png')}
            style={styles.headerBg}
            resizeMode="cover">
            <ImageView
              source={require('../assets/image/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </ImageBackground>
        </View>
        <View style={styles.formSection}>
          <View style={styles.otpRow}>
            {['pin1', 'pin2', 'pin3', 'pin4'].map((field, idx) => (
              <TextInput
                key={field}
                ref={el => (inputRefs.current[idx] = el)}
                style={[styles.otpBox, error ? styles.otpBoxError : null]}
                value={pin[field as keyof typeof pin]}
                onChangeText={text => {
                  const digit = text.replace(/[^0-9]/g, '').slice(-1);
                  setPin(prev => ({...prev, [field]: digit}));
                  setError('');
                  if (digit && idx < 3) {
                    inputRefs.current[idx + 1]?.focus();
                  }
                }}
                onKeyPress={({nativeEvent}) => {
                  if (nativeEvent.key === 'Backspace' && !pin[field as keyof typeof pin] && idx > 0) {
                    inputRefs.current[idx - 1]?.focus();
                  }
                }}
                keyboardType="numeric"
                maxLength={1}
                secureTextEntry
              />
            ))}
          </View>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} activeOpacity={visible ? 1 : 0.7}>
            {visible ? (
              <ActivityIndicator size="small" color="#000" />
            ) : (
              <Text style={styles.loginBtnText}>Login</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
      <AlertBox
        isVisible={exitAlertVisible}
        onClose={() => setExitAlertVisible(false)}
        onReserve={handleExitConfirm}
        messageProps={
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Confirm Exit</Text>
            <Text style={styles.alertMessage}>
              Are you sure you want to exit the app?
            </Text>
          </View>
        }
        closeTitle="Cancel"
        doneTitle="Exit"
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  headerSection: {
    height: height * 0.42,
    backgroundColor: '#110D0E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '65%',
    height: '65%',
  },
  formSection: {
    flex: 1,
    padding: 15,
    paddingTop: 30,
    alignItems: 'center',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginVertical: 10,
  },
  otpBox: {
    width: 50,
    height: 55,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.yellow,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  otpBoxError: {
    borderColor: '#E53935',
  },
  errorText: {
    color: '#E53935',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  loginBtn: {
    marginTop: 28,
    backgroundColor: Colors.yellow,
    borderRadius: 18,
    padding: 16,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 55,
  },
  loginBtnText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
  alertContent: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 8,
  },
  alertMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default Login;
