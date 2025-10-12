import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
  SetPin: undefined;
  Profile: undefined;
};

type SignUpScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Profile'
>;

const Profile: React.FC = () => {
    const navigation = useNavigation<SignUpScreenNavigationProp>();
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const handleLogout = () => Alert.alert('Logout', 'You have been logged out');

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
       <TouchableOpacity
                 onPress={() => navigation.goBack()}
               >
                 <Ionicons name="arrow-back-circle" size={28} color="#fff" />
               </TouchableOpacity>
               
        <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Profile Info */}
        <View style={styles.card}>
          <Ionicons name="person-circle-outline" size={60} color="#121314ff" style={{ alignSelf: 'center' }} />
          <Text style={styles.name}>Tripti Shukla</Text>
          <Text style={styles.email}>tripti.shukla@email.com</Text>
        </View>

        {/* Security Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}></Text>

          <TouchableOpacity style={styles.row} 
           onPress={() => navigation.navigate('SetPin')}>
            <View style={styles.rowLeft}>
              <Ionicons name="key-outline" size={20} color="#fff" />
              <Text style={styles.rowText}>Change PIN</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={18} color="#ccc" />
          </TouchableOpacity>

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="finger-print-outline" size={20} color="#fff" />
              <Text style={styles.rowText}>Enable Biometrics</Text>
            </View>
            <Switch
              value={isBiometricEnabled}
              onValueChange={setIsBiometricEnabled}
              thumbColor={isBiometricEnabled ? '#82B1FF' : '#ccc'}
              trackColor={{ false: '#666', true: '#4db8ff' }}
            />
          </View>
  <TouchableOpacity style={styles.row}   onPress={() => navigation.navigate('Welcome')}>
            <View style={styles.rowLeft}>
              <Ionicons name="document-outline" size={20} color="#fff" />
              <Text style={styles.rowText}>LogOut</Text>
            </View>
                <Ionicons name="log-out-outline" size={18} color="#fff" />
          </TouchableOpacity>
          
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  headerTitle: {
        color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    justifyContent: 'center',
    alignItems: 'center',
    right:150
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 6,
  },
  email: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 6,
  },
  sectionTitle: {
    color: '#82B1FF',
    fontWeight: '700',
    marginBottom: 8,
    fontSize: 16,
  },
  header:{
     flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowText: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 10,
  },
  valueText: {
    color: '#ccc',
    fontSize: 14,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ff4d4d',
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 20,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 8,
  },
});
