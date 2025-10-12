import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ReactNativeBiometrics from 'react-native-biometrics';
import { useNavigation, NavigationProp } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

// ✅ Define all routes available in your App.tsx
type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
  SetPin: undefined;
  Dashboard: undefined;
  Doublesecurity: undefined;
};

const Doublesecurity = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [mode, setMode] = useState<'menu' | 'pin' | 'password'>('menu');
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');

  // ✅ Safe navigation to Dashboard
  const goToDashboard = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard' }],
    });
  };

  // 🔹 Handle Biometric
  const handleBiometric = async () => {
    const rnBiometrics = new ReactNativeBiometrics();

    try {
      const { available } = await rnBiometrics.isSensorAvailable();

      if (!available) {
        Alert.alert('Error', 'Biometrics not available on this device.');
        return;
      }

      rnBiometrics
        .simplePrompt({ promptMessage: 'Confirm fingerprint' })
        .then(result => {
          if (result.success) {
            goToDashboard(); // ✅ Navigate when success
          } else {
            Alert.alert('Cancelled', 'User cancelled biometric prompt');
          }
        })
        .catch(() => {
          Alert.alert('Error', 'Add fingerprint/face from mobile settings first.');
        });
    } catch (e) {
      Alert.alert('Error', 'Biometric check failed');
    }
  };

  // 🔹 Handle PIN
  const handlePinSubmit = () => {
    if (pin.length === 4) {
      goToDashboard(); // ✅ Navigate when PIN correct
    } else {
      Alert.alert('Error', 'Please enter 4 digits');
    }
  };

  // 🔹 Handle Password
  const handlePasswordSubmit = () => {
    if (password.trim()) {
      goToDashboard(); // ✅ Navigate when Password entered
    } else {
      Alert.alert('Error', 'Enter password');
    }
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
         <TouchableOpacity
                  style={styles.backIcon}
                  onPress={() => navigation.goBack()}
                >
                  <Ionicons name="arrow-back-circle" size={28} color="#fff" />
                </TouchableOpacity>
        <View style={styles.inner}>
          {/* Header Image */}
          <Image
            source={{
              uri: 'https://www.quickewallet.com/wp-content/uploads/2023/02/fintech_section_1.png',
            }}
            style={styles.headerImage}
            resizeMode="contain"
          />

          {/* Welcome Text */}
          <Text style={styles.welcomeText}>Hi Tripti Shukla 👋</Text>
          <Text style={styles.subtitle}>
            {mode === 'menu'
              ? 'Choose your login method'
              : mode === 'pin'
              ? 'Enter 4 Digit PIN'
              : 'Enter Password'}
          </Text>

          {/* MENU */}
          {mode === 'menu' && (
            <View style={styles.optionsContainer}>
              <TouchableOpacity style={styles.optionButton} onPress={() => setMode('pin')}>
                <Ionicons name="keypad" size={26} color="#fff" />
                <Text style={styles.optionText}>Use PIN</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.optionButton} onPress={handleBiometric}>
                <MaterialCommunityIcons name="fingerprint" size={28} color="#fff" />
                <Text style={styles.optionText}>Use Biometric</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.optionButton} onPress={() => setMode('password')}>
                <Ionicons name="lock-closed" size={24} color="#fff" />
                <Text style={styles.optionText}>Use Password</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* PIN INPUT */}
          {mode === 'pin' && (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.pinInput}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
                value={pin}
                onChangeText={setPin}
                placeholder="Enter ...."
                placeholderTextColor="#ccc"
              />
              <TouchableOpacity style={styles.submitBtn} onPress={handlePinSubmit}>
                <Text style={styles.submitText}>SUBMIT</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* PASSWORD INPUT */}
          {mode === 'password' && (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.pinInput}
                secureTextEntry
                placeholder="Enter Password"
                placeholderTextColor="#ccc"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity style={styles.submitBtn} onPress={handlePasswordSubmit}>
                <Text style={styles.submitText}>SUBMIT</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Doublesecurity;

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  inner: { alignItems: 'center', paddingHorizontal: 24, width: '100%' },
  headerImage: {
    width: width * 0.85,
    height: height * 0.25,
    marginBottom: 20,
    borderRadius: 12,
  },
  welcomeText: { fontSize: 26, color: '#fff', fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 16, color: '#dbe9ff', marginBottom: 30 },
  optionsContainer: { width: '100%', alignItems: 'center' },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    width: '85%',
    paddingVertical: 16,
    borderRadius: 30,
    marginBottom: 20,
    justifyContent: 'center',
  },
  optionText: { color: '#fff', fontSize: 18, fontWeight: '600', marginLeft: 12 },
  inputContainer: { width: '85%', alignItems: 'center' },
  pinInput: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: '100%',
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    borderRadius: 30,
    paddingVertical: 14,
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: '#82B1FF',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
  },
   backIcon: {
    position: 'absolute',
    top: 30,
    left: 16,
    zIndex: 10,
    padding: 8,
  },
  submitText: { color: '#1e3c72', fontSize: 16, fontWeight: '700' },
  forgotContainer: { marginTop: 20 },
  forgotText: { color: '#82B1FF', fontSize: 15, fontWeight: '600' },
  backText: { color: '#fff', fontSize: 14, marginTop: 20 },
});
