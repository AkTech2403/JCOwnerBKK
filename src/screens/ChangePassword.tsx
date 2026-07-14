import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  BackHandler,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {Colors} from 'constant/appConstants';
import PopUp from 'components/PopUp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useChangePasswordMutation} from 'services/modules/dashboard';

interface Props {
  navigation: any;
}

const ChangePassword: React.FC<Props> = ({navigation}) => {
  const [oldPin, setOldPin] = useState({o1: '', o2: '', o3: '', o4: ''});
  const [newPin, setNewPin] = useState({n1: '', n2: '', n3: '', n4: ''});
  const [confirmPin, setConfirmPin] = useState({c1: '', c2: '', c3: '', c4: ''});
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);
  const [popUpVisible, setPopUpVisible] = useState(false);
  const [successText, setSuccessText] = useState('');

  const oldRefs = useRef<(TextInput | null)[]>([]);
  const newRefs = useRef<(TextInput | null)[]>([]);
  const confirmRefs = useRef<(TextInput | null)[]>([]);

  const [changePassword] = useChangePasswordMutation();

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('Home');
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [navigation]);

  const getPinValue = (pinObj: any) =>
    ['1', '2', '3', '4'].map(k => pinObj[`${Object.keys(pinObj)[0]?.charAt(0) || ''}${k}`] || '').join('');

  const getOldPin = () => [oldPin.o1, oldPin.o2, oldPin.o3, oldPin.o4].join('');
  const getNewPin = () => [newPin.n1, newPin.n2, newPin.n3, newPin.n4].join('');
  const getConfirmPin = () => [confirmPin.c1, confirmPin.c2, confirmPin.c3, confirmPin.c4].join('');

  const clearAll = () => {
    setOldPin({o1: '', o2: '', o3: '', o4: ''});
    setNewPin({n1: '', n2: '', n3: '', n4: ''});
    setConfirmPin({c1: '', c2: '', c3: '', c4: ''});
  };

  const handleSubmit = async () => {
    const old = getOldPin();
    const newP = getNewPin();
    const confirm = getConfirmPin();

    if (!old) {
      setError('Enter old PIN');
      return;
    }
    if (!newP) {
      setError('Enter new PIN');
      return;
    }
    if (!confirm) {
      setError('Enter confirm PIN');
      return;
    }
    if (newP !== confirm) {
      setError('New PIN and confirm PIN do not match');
      return;
    }

    setError('');
    setVisible(true);
    try {
      const result: any = await changePassword({
        oldPassword: old,
        newPassword: newP,
        confirmPassword: confirm,
      });
      if (result.error) {
        setError(result.error.message || 'Change password failed');
        clearAll();
      } else {
        setSuccessText(result.data?.message || 'Password changed successfully');
        setPopUpVisible(true);
      }
    } catch (e) {
      setError('Something went wrong');
    } finally {
      setVisible(false);
    }
  };

  const handlePopUpOk = async () => {
    setPopUpVisible(false);
    try {
      await AsyncStorage.clear();
    } catch (e) {
      console.log(e);
    }
    navigation.navigate('Login');
  };

  const renderOtpRow = (
    values: any,
    fieldKeys: string[],
    refs: React.MutableRefObject<(TextInput | null)[]>,
    setter: React.Dispatch<React.SetStateAction<any>>,
  ) =>
    fieldKeys.map((field, idx) => (
      <TextInput
        key={field}
        ref={el => (refs.current[idx] = el)}
        style={[styles.otpBox, error && styles.otpBoxError]}
        value={values[field]}
        onChangeText={text => {
          const digit = text.replace(/[^0-9]/g, '').slice(-1);
          setter((prev: any) => ({...prev, [field]: digit}));
          setError('');
          if (digit && idx < 3) {
            refs.current[idx + 1]?.focus();
          }
        }}
        onKeyPress={({nativeEvent}) => {
          if (nativeEvent.key === 'Backspace' && !values[field] && idx > 0) {
            refs.current[idx - 1]?.focus();
          }
        }}
        keyboardType="numeric"
        maxLength={1}
        secureTextEntry
      />
    ));

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.fieldLabel}>OLD PIN</Text>
          <View style={styles.otpRow}>
            {renderOtpRow(oldPin, ['o1', 'o2', 'o3', 'o4'], oldRefs, setOldPin)}
          </View>

          <Text style={styles.fieldLabel}>NEW PIN</Text>
          <View style={styles.otpRow}>
            {renderOtpRow(newPin, ['n1', 'n2', 'n3', 'n4'], newRefs, setNewPin)}
          </View>

          <Text style={styles.fieldLabel}>CONFIRM PIN</Text>
          <View style={styles.otpRow}>
            {renderOtpRow(confirmPin, ['c1', 'c2', 'c3', 'c4'], confirmRefs, setConfirmPin)}
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity
            style={styles.updateBtn}
            onPress={handleSubmit}
            activeOpacity={visible ? 1 : 0.7}>
            {visible ? (
              <ActivityIndicator size="small" color="#000" />
            ) : (
              <Text style={styles.updateBtnText}>Update</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      <PopUp
        title="Message"
        positiveText="OK"
        visible={popUpVisible}
        onPositivePress={handlePopUpOk}
        children={
          <View>
            <Text style={styles.popUpText}>{successText}</Text>
          </View>
        }
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  section: {
    margin: 15,
    padding: 15,
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 8,
    marginTop: 16,
    textAlign: 'center',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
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
    marginTop: 8,
  },
  updateBtn: {
    marginTop: 28,
    backgroundColor: Colors.yellow,
    borderRadius: 18,
    padding: 16,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 55,
  },
  updateBtnText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
  popUpText: {
    fontSize: 16,
    color: '#fff',
    padding: 15,
  },
});

export default ChangePassword;
