import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { Entypo } from '@expo/vector-icons'; // or your icon library

// Define your navigation types
type RootStackParamList = {
  Dashboard: undefined;
  ExpenseList: undefined;
  Analytics: undefined;
  Settings: undefined;
  // other screens...
};

type DrawerParamList = {
  Dashboard: undefined;
  ExpenseList: undefined;
  Analytics: undefined;
  Settings: undefined;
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
];

const Dashboard = () => {
  const navigation = useNavigation<DashboardScreenProp>();

  const renderExpense = ({ item }: { item: Expense }) => {
    return (
      <View style={styles.expenseCard}>
        <Text style={styles.expenseTitle}>{item.title}</Text>
        <Text style={styles.expenseDate}>{item.date}</Text>
        <Text style={styles.expenseAmount}>{item.amount}</Text>
      </View>
    );
  };

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        {/* Top bar with drawer icon */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation.toggleDrawer()}
            style={styles.menuButton}
          >
            <Entypo name="menu" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>Dashboard</Text>
        </View>

        {/* Current Balance card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceValue}>₹ 12,345</Text>
          <TouchableOpacity style={styles.addBalanceButton}>
            <Text style={styles.addBalanceText}>+ Add Balance</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('ExpenseList')}
            >
              <Text style={styles.actionText}>+ Add Expense</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('ExpenseList')}
            >
              <Text style={styles.actionText}>View Expenses</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Expenses */}
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent Expenses</Text>
          <FlatList
            data={dummyExpenses}
            keyExtractor={item => item.id}
            renderItem={renderExpense}
            style={styles.expensesList}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
    padding: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  menuButton: {
    padding: 8,
  },
  topBarTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginLeft: 16,
  },
  balanceCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#e0e0e0',
    fontSize: 16,
  },
  balanceValue: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '700',
    marginVertical: 12,
  },
  addBalanceButton: {
    backgroundColor: '#82B1FF',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  addBalanceText: {
    color: '#1e3c72',
    fontSize: 16,
    fontWeight: '700',
  },
  quickActions: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    flex: 1,
    marginHorizontal: 8,
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  recentSection: {
    flex: 1,
  },
  expensesList: {
    marginTop: 8,
  },
  expenseCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 16,
    borderRadius: 15,
    marginVertical: 6,
  },
  expenseTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  expenseDate: {
    color: '#e0e0e0',
    fontSize: 14,
    marginTop: 4,
  },
  expenseAmount: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'right',
  },
});
