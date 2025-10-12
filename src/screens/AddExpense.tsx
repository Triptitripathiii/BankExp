import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  PermissionsAndroid,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import Geolocation from '@react-native-community/geolocation';
import { promptForEnableLocationIfNeeded } from 'react-native-android-location-enabler';
import PrimaryButton from '../components/PrimaryButton';

type DrawerParamList = {
  Dashboard: undefined;
  ExpenseList: undefined;
  AddExpense: undefined;
};

type AddExpenseScreenProp = DrawerNavigationProp<DrawerParamList, 'AddExpense'>;

const AddExpense = () => {
  const navigation = useNavigation<AddExpenseScreenProp>();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Food');
  const [useLocation, setUseLocation] = useState(false);
  const [receiptUri, setReceiptUri] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  const handleUpload = () => {
    Alert.alert('Upload Receipt', 'Choose an option', [
      {
        text: 'Camera',
        onPress: () => {
          launchCamera({ mediaType: 'photo' }, (res) => {
            if (res.assets && res.assets.length > 0) {
              setReceiptUri(res.assets[0].uri || null);
            }
          });
        },
      },
      {
        text: 'Gallery',
        onPress: () => {
          launchImageLibrary({ mediaType: 'photo' }, (res) => {
            if (res.assets && res.assets.length > 0) {
              setReceiptUri(res.assets[0].uri || null);
            }
          });
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  // Save button
  const handleSave = () => {
    if (!amount || !description) {
      Alert.alert('Missing Info', 'Please enter required feilds.');
      return;
    }
    Alert.alert('Expense Saved', `Amount: ₹${amount}\nCategory: ${category}`);
    navigation.goBack();
  };

  const handleLocationToggle = async (value: boolean) => {
    console.log("Location granted check>>>>>", PermissionsAndroid)
    if (!value) {
      setUseLocation(false);
      return;
    }

    if (Platform.OS === 'android') {
      
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'App needs access to your location to attach it to the expense.',
            buttonPositive: 'Allow',
            buttonNegative: 'Deny',
          }
        );

        if (granted == PermissionsAndroid?.RESULTS?.GRANTED) {
          setUseLocation(false);
          Alert.alert('Permission Denied', 'Location access is required.');
          return;
        }

        // Open the system "Location Accuracy" dialog
        await promptForEnableLocationIfNeeded({
          interval: 10000,
        });

        setUseLocation(true);
        Geolocation.getCurrentPosition(
          (pos) => console.log('Coordinates:', pos.coords),
          (err) => console.warn('Location error:', err),
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      } catch (err: any) {
        console.warn('Location enabling failed:', err);
        setUseLocation(false);
      }
    } else {
      // iOS logic
      Geolocation.requestAuthorization();
      Geolocation.getCurrentPosition(
        (pos) => {
          console.log(pos.coords);
          setUseLocation(true);
        },
        (err) => {
          console.warn(err);
          setUseLocation(false);
          Alert.alert(
            'Permission Denied',
            'Location permission is required to enable this feature.'
          );
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    }
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                 <TouchableOpacity
                                   style={styles.backIcon}
                                   onPress={() => navigation.goBack()}
                                 >
                                   <Ionicons name="arrow-back-circle" size={28} color="#fff" />
                                 </TouchableOpacity>
              <Text style={styles.headerTitle}>Add Expense</Text>
              <View style={{ width: 26 }} />
            </View>

            <Text style={styles.label}>Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor="#ccc"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />

            {/* Description */}
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
              placeholder="Enter description"
              placeholderTextColor="#ccc"
              multiline
              maxLength={100}
              value={description}
              onChangeText={setDescription}
            />

            {/* Category */}
            <Text style={styles.label}>Category</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowPicker(!showPicker)}
            >
              <Text style={styles.dropdownText}>{category}</Text>
              <Ionicons
                name={showPicker ? 'chevron-up-outline' : 'chevron-down-outline'}
                size={20}
                color="#fff"
              />
            </TouchableOpacity>
            {showPicker && (
              <View style={styles.dropdownMenu}>
                {['Food', 'Travel', 'Shopping', 'Bills', 'Others'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => {
                      setCategory(cat);
                      setShowPicker(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.dropdownItem,
                        category === cat && { color: '#4db8ff', fontWeight: '700' },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Receipt Upload */}
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Receipt Photo *</Text>
              <TouchableOpacity onPress={handleUpload}>
                <Ionicons name="camera-outline" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
            {receiptUri && (
              <Image source={{ uri: receiptUri }} style={styles.receiptImage} />
            )}

            {/* Location Toggle */}
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Use Current Location</Text>
              <Switch
                value={useLocation}
                onValueChange={handleLocationToggle}
                trackColor={{ false: '#666', true: '#4db8ff' }}
                thumbColor="#fff"
              />
            </View>

            <View style={{ height: 100 }} />
          </ScrollView>

          <View style={styles.saveButtonContainer}>
                 <PrimaryButton
  title="SAVE EXPENSE"
  onPress={handleSave}
/>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AddExpense;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  label: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    color: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  dropdown: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
    backIcon: {
    // position: 'absolute',
    // top: 30,
    // left: 16,
    // zIndex: 10,
    // padding: 8,
  },
  dropdownText: { color: '#fff', fontSize: 16 },
  dropdownMenu: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    marginTop: 6,
    overflow: 'hidden',
  },
  dropdownItem: {
    color: '#fff',
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  receiptImage: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginTop: 10,
  },
  saveButtonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  saveButton: {
    backgroundColor: '#82B1FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveText: {
    color: '#1e3c72',
    fontSize: 18,
    fontWeight: '700',
  },
});