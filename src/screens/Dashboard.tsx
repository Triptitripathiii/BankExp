import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
} from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

type DrawerParamList = {
  Dashboard: undefined;
  AddExpense: undefined;
  Analytics: undefined;
  Settings: undefined;
  Profile: undefined;
  ViewExpenseList: undefined;
  Notification: undefined;
  AddBalance: undefined;
};

type DashboardScreenProp = DrawerNavigationProp<DrawerParamList, 'Dashboard'>;

interface Expense {
  id: string;
  title: string;
  amount: string;
  date: string;
}

const dummyExpenses: Expense[] = [
  { id: '1', title: 'Groceries', amount: '₹ 500', date: 'Oct 1' },
  { id: '2', title: 'Transport', amount: '₹ 120', date: 'Oct 2' },
  { id: '3', title: 'Utilities', amount: '₹ 850', date: 'Oct 3' },
  { id: '4', title: 'Movie', amount: '₹ 300', date: 'Oct 4' },
  { id: '5', title: 'Dinner', amount: '₹ 600', date: 'Oct 5' },
  { id: '6', title: 'Gaming', amount: '₹ 2000', date: 'Oct 5' },
];

const Dashboard = () => {
  const navigation = useNavigation<DashboardScreenProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [isHidden, setIsHidden] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const insets = useSafeAreaInsets();

  const renderExpense = ({ item }: { item: Expense }) => (
    <View style={styles.expenseCard}>
      <View>
        <Text style={styles.expenseTitle}>{item.title}</Text>
        <Text style={styles.expenseDate}>{item.date}</Text>
      </View>
      <Text style={styles.expenseAmount}>{item.amount}</Text>
    </View>
  );

  const handleSaveBalance = () => {
    if (!amount.trim()|| amount.trim() === '0') {
      Alert.alert('Please Check Amount Section.');
      return;
    }
    console.log('Balance Added:', { amount, note });
    setAmount('');
    setNote('');
    setModalVisible(false);
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <SafeAreaView style={[styles.safe, { paddingHorizontal: 16 }]}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          {/* Top Bar */}
          <View style={styles.topBar}>
            <TouchableOpacity
                     style={styles.backIcon}
                     onPress={() => navigation.goBack()}
                   >
                     {/* <Ionicons name="arrow-back-circle" size={28} color="#fff" /> */}
                   </TouchableOpacity>

            <Text style={styles.topBarTitle}>DashBoard</Text>

            <View style={styles.rightIcons}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Notification')}
                style={styles.iconButton}
              >
                <Ionicons name="notifications-outline" size={26} color="#fff" />
              </TouchableOpacity>
                <TouchableOpacity
                onPress={() => navigation.navigate('Profile')}
                style={styles.iconButton}
              >
                <Ionicons name="person-circle-outline" size={26} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

        

          <LinearGradient
            colors={['#0b0b0cff', '#1e1e25ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.balanceCard, { borderWidth: 1.2, borderColor: '#ffffff' }]}
          >
            <View style={styles.balanceLeftContent}>
              <Text style={styles.balanceLabel}>Current Balance</Text>
              <View style={styles.balanceRow}>
                <Text style={styles.balanceValue}>
                  {isHidden ? '••••••' : '₹ 12,345'}
                </Text>
                <TouchableOpacity onPress={() => setIsHidden(!isHidden)}>
                  <Ionicons
                    name={isHidden ? 'eye-off-outline' : 'eye-outline'}
                    size={22}
                    color="#fff"
                    style={{ marginLeft: 8 }}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.addBalanceContainer}>
              <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Text style={styles.addBalanceTextLink}>+ Add Balance</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('AddExpense')}
              >
                <Ionicons name="add-circle-outline" size={26} color="#fff" />
                <Text style={styles.actionText}>Add Expense</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('ViewExpenseList')}
              >
                <Ionicons name="list-outline" size={26} color="#fff" />
                <Text style={styles.actionText}>View Expenses</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Expenses */}
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recent Expenses</Text>
            <FlatList
              data={dummyExpenses}
              keyExtractor={(item) => item.id}
              renderItem={renderExpense}
              showsVerticalScrollIndicator={false}
              style={styles.expensesList}
            />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add Balance</Text>

            <TextInput
              placeholder="Enter Amount"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              style={styles.input}
            />

            <TextInput
              placeholder="Note (optional)"
              placeholderTextColor="#aaa"
              value={note}
              onChangeText={setNote}
              style={[styles.input, { height: 80 }]}
              multiline
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#6495ed' }]}
                onPress={handleSaveBalance}
              >
                <Text style={styles.modalButtonText}>SAVE</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#444' }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>CANCEL</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },

  // Top Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topBarTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    justifyContent: 'center',
    alignItems: 'center',
    left:30
  },
  rightIcons: { flexDirection: 'row' },
  iconButton: { padding: 8 },

  // Search Bar
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 10,
    marginVertical: 14,
    alignItems: 'center',
  },
  searchInput: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
    marginLeft: 8,
  },
    backIcon: {
  },

  balanceCard: {
    borderRadius: 20,
    padding: 35,
    marginTop: 25,
    marginBottom: 22,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLeftContent: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#6495ed',
    fontSize: 16,
    marginBottom: 4,
  },
  balanceValue: {
    color: '#6495ed',
    fontSize: 32,
    fontWeight: '700',
  },

  addBalanceContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    top: 50,
  },
  addBalanceTextLink: {
    color: '#6495ed',
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },

  // Quick Actions
  quickActions: { marginBottom: 20 },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionButton: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
  },

  // Expenses
  recentSection: { flex: 1 },
  expensesList: { marginTop: 6 },
  expenseCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    padding: 14,
    borderRadius: 14,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expenseTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  expenseDate: { color: '#ddd', fontSize: 13 },
  expenseAmount: { color: '#fff', fontSize: 16, fontWeight: '700' },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: '#1c1c24',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#6495ed',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 12,
    color: '#fff',
    fontSize: 16,
    marginBottom: 14,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  modalButton: {
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 25,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});