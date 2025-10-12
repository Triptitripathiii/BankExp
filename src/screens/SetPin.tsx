import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PrimaryButton from '../components/PrimaryButton';

type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
  SetPin: undefined;
  Doublesecurity: undefined;
};

type SetPinScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SetPin'
>;

const { width, height } = Dimensions.get('window');

const SetPin = () => {
  const navigation = useNavigation<SetPinScreenNavigationProp>();
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const handleSetPin = () => {
    if (pin.length < 4 || confirmPin.length < 4) {
      Alert.alert('Validation', 'PIN must be 4 digits long.');
      return;
    }
    if (pin !== confirmPin) {
      Alert.alert('Validation', 'PINs do not match.');
      return;
    }

    // Proceed to next step
    Alert.alert('Success', 'PIN has been set successfully!');
    navigation.navigate('Doublesecurity'); // Or wherever you'd like to go
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            style={styles.inner}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'android' ? 40 : 0}
          >
            <TouchableOpacity
                    style={styles.backIcon}
                    onPress={() => navigation.goBack()}
                  >
                    <Ionicons name="arrow-back-circle" size={28} color="#fff" />
                  </TouchableOpacity>

            {/* Image */}
            <View style={styles.imageContainer}>
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/8631/8631492.png',
                }}
                style={styles.headerImage}
                resizeMode="contain"
              />
            </View>

            {/* Form */}
            <View style={styles.formContainer}>
              <Text style={styles.title}>Set Your PIN</Text>
              <Text style={styles.subtitle}>
                Secure your account with a 4-digit PIN
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter 4-digit PIN"
                placeholderTextColor="#ccc"
                value={pin}
                onChangeText={setPin}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
              />

              <TextInput
                style={styles.input}
                placeholder="Confirm PIN"
                placeholderTextColor="#ccc"
                value={confirmPin}
                onChangeText={setConfirmPin}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
              />

              {/* <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSetPin}
                activeOpacity={0.8}
              >
                <Text style={styles.submitButtonText}>SET PIN</Text>
              </TouchableOpacity> */}
                   <PrimaryButton
  title="SET PIN"
  onPress={handleSetPin}
/>
            </View>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SetPin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
 backIcon: {
    position: 'absolute',
    top: 10,
    left: 16,
    zIndex: 10,
    padding: 8,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: height * 0.05,
  },
  headerImage: {
    width: width * 0.5,
    height: height * 0.2,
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
    marginBottom: 12,
  },
  subtitle: {
    color: '#e0e0e0',
    textAlign: 'center',
    marginBottom: 24,
    fontSize: 14,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 30,
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 8,
  },
  submitButton: {
    backgroundColor: '#82B1FF',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  submitButtonText: {
    color: '#1e3c72',
    fontSize: 18,
    fontWeight: '700',
  },
});
