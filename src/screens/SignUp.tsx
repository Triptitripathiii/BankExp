import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PrimaryButton from '../components/PrimaryButton';

type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
  SetPin: undefined;
};

type SignUpScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SignUp'
>;

const { width, height } = Dimensions.get('window');

const SignUp = () => {
  const navigation = useNavigation<SignUpScreenNavigationProp>();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    let interval: number | undefined;
    if (otpModalVisible && timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000) as unknown as number;
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [otpModalVisible, timer]);

  const handleSubmit = () => {
    if (!fullName.trim()) {
      Alert.alert('Validation', 'Please enter full name');
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Validation', 'Please enter valid phone number');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Validation', 'Please enter password');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation', 'Passwords do not match');
      return;
    }

    setOtp('');
    setTimer(30);
    setOtpModalVisible(true);
  };

  const handleVerify = () => {
    if (otp.length !== 6) {
      Alert.alert('Validation', 'Please enter 6 digit OTP');
      return;
    }
    setOtpModalVisible(false);
    navigation.navigate('SetPin');
  };

  const handleResend = () => {
    setOtp('');
    setTimer(30);
    Alert.alert('OTP', 'New OTP sent to your phone number');
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backIcon}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-circle" size={28} color="#fff" />
        </TouchableOpacity>

        <KeyboardAvoidingView
          style={styles.inner}
          behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.formContainer}>
              <Text style={styles.title}>Create Account</Text>

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#ccc"
                value={fullName}
                onChangeText={setFullName}
              />
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                placeholderTextColor="#ccc"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />

              {/* Password Field */}
              <View style={styles.passwordWrapper}>
                <TextInput
                  style={styles.inputWithIcon}
                  placeholder="Password"
                  placeholderTextColor="#ccc"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!passwordVisible}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setPasswordVisible(!passwordVisible)}
                  style={styles.iconInsideInput}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons
                    name={passwordVisible ? 'eye' : 'eye-off'}
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>

              {/* Confirm Password Field */}
              <View style={styles.passwordWrapper}>
                <TextInput
                  style={styles.inputWithIcon}
                  placeholder="Confirm Password"
                  placeholderTextColor="#ccc"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!confirmPasswordVisible}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() =>
                    setConfirmPasswordVisible(!confirmPasswordVisible)
                  }
                  style={styles.iconInsideInput}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons
                    name={confirmPasswordVisible ? 'eye' : 'eye-off'}
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>

              {/* <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit}
                activeOpacity={0.8}
              >
                <Text style={styles.submitButtonText}>SUBMIT</Text>
              </TouchableOpacity> */}
                   <PrimaryButton
  title="SUBMIT"
  onPress={handleSubmit}
/>

              <View style={styles.bottomPrompt}>
                <Text style={styles.promptText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text style={styles.loginText}>SIGN IN</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* OTP Modal */}
      <Modal
        visible={otpModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setOtpModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <LinearGradient
            colors={['#1e3c72', '#2a5298']}
            style={styles.modalContainer}
          >
            <Text style={styles.modalTitle}>Enter 6-digit OTP</Text>
            <TextInput
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              placeholder="******"
              placeholderTextColor="#bbb"
              autoFocus
            />

            <Text style={styles.resendText}>
              Didn’t get code? {timer > 0 ? `Reset in ${timer}s` : ''}
            </Text>

            {timer === 0 && (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendLink}>Resend Code</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.verifyButton}
              onPress={handleVerify}
              activeOpacity={0.8}
            >
              <Text style={styles.verifyButtonText}>VERIFY</Text>
            </TouchableOpacity>

                 {/* <PrimaryButton
                //  style={styles.verifyButton}
  title="VERIFY"
  onPress={handleVerify}
/> */}
          </LinearGradient>
        </View>
      </Modal>
    </LinearGradient>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  backIcon: {
    position: 'absolute',
    top: 30,
    left: 16,
    zIndex: 10,
    padding: 8,
  },
  inner: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  formContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 28,
    padding: 24,
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 30,
  },
  passwordWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  inputWithIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 30,
    paddingRight: 45,
  },
  iconInsideInput: {
    position: 'absolute',
    right: 15,
    top: '50%',
    transform: [{ translateY: -12 }],
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: '#82B1FF',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  submitButtonText: {
    color: '#1e3c72',
    fontSize: 18,
    fontWeight: '700',
  },
  bottomPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  promptText: {
    color: '#e0e0e0',
  },
  loginText: {
    color: '#FFD700',
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    color: '#fff',
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#82B1FF',
    borderRadius: 10,
    width: '80%',
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 12,
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  resendText: {
    color: '#bbd4ff',
    marginBottom: 4,
  },
  resendLink: {
    color: '#FFD700',
    fontWeight: '700',
    marginBottom: 12,
  },
  verifyButton: {
    backgroundColor: '#82B1FF',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  verifyButtonText: {
    color: '#1e3c72',
    fontSize: 16,
    fontWeight: '700',
  },
});
