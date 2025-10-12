import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';

type DrawerParamList = {
  Dashboard: undefined;
  AddBalance: undefined;
};

type AddBalanceScreenProp = DrawerNavigationProp<
  DrawerParamList,
  'AddBalance'
>;

const AddBalance = () => {
  const navigation = useNavigation<AddBalanceScreenProp>();
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const handleSave = () => {
    const numericAmount = parseFloat(amount);

    if (!amount || isNaN(numericAmount)) {
      Alert.alert('Invalid Input', 'Please enter a valid amount.');
      return;
    }

    if (numericAmount <= 0) {
      Alert.alert('Invalid Amount', 'Amount must be greater than zero.');
      return;
    }

    Alert.alert('Balance Saved', `₹${numericAmount} has been added successfully.`);
    navigation.goBack();
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back-outline" size={26} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Add Balance</Text>
              <View style={{ width: 26 }} />
            </View>

            {/* Amount */}
            <Text style={styles.label}>Amount</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter balance amount"
              placeholderTextColor="#ccc"
              keyboardType="numeric"
              value={amount}
              onChangeText={(text) => setAmount(text.replace(/[^0-9.]/g, ''))} // restrict to numbers
            />

            {/* Optional Note */}
            <Text style={styles.label}>Note (Optional)</Text>
            <TextInput
              style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
              placeholder="Add a note..."
              placeholderTextColor="#ccc"
              multiline
              value={note}
              onChangeText={setNote}
            />

            <View style={{ height: 100 }} />
          </ScrollView>

          {/* Save Button */}
          <View style={styles.saveButtonContainer}>
            {/* <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>SAVE BALANCE</Text>
            </TouchableOpacity> */}
                 <PrimaryButton
  title="SAVE BALANCE"
  onPress={handleSave}
/>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AddBalance;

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
  saveButtonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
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
