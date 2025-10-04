import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
};

type WelcomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Welcome'
>;

const { height } = Dimensions.get('window');

const Welcome = () => {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  return (
    <LinearGradient
      colors={['#1e3c72', '#2a5298']}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1, justifyContent: 'space-between' }}>
        <View style={styles.topContainer}>
          <Image
            source={{
              uri: 'https://myboostbank.co/sites/default/files/2024-03/banking_hub.png',
            }}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.title}>
            Welcome to <Text style={styles.highlight}>Paypoint</Text>
          </Text>
          <Text style={styles.subtitle}>Visualize where your money goes 💸</Text>
        </View>

        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.9}
          >
            <Text style={styles.signInText}>SIGN IN</Text>
          </TouchableOpacity>

          {/* Sign Up Prompt */}
          <View style={styles.signUpPrompt}>
            <Text style={styles.signUpPromptText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.signUpText}>SIGN UP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topContainer: {
    alignItems: 'center',
    marginTop: height * 0.08,
    paddingHorizontal: 24,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
    borderRadius: 90,
    borderWidth: 2,
    borderColor: '#ffffff66',
    backgroundColor: '#ffffff66',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    color: '#fff',
    marginBottom: 12,
  },
  highlight: {
    color: '#82B1FF',
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e0e0',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  bottomContainer: {
    padding: 24,
  },
  signInButton: {
    backgroundColor: '#82B1FF',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  signInText: {
    color: '#1e3c72',
    fontSize: 22,
    fontWeight: '800',
  },
  signUpPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  signUpPromptText: {
    color: '#fff',
    fontSize: 14,
  },
  signUpText: {
        color: '#FFD700',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
});
