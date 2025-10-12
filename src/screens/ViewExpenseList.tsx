import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PieChart } from 'react-native-chart-kit';

type DrawerParamList = {
  Dashboard: undefined;
  AddExpense: undefined;
  ViewExpenseList: undefined;
};

type Expense = {
  id: string;
  category: string;
  description: string;
  date: string;
  amount: number;
};

type ViewExpenseListScreenProp = DrawerNavigationProp<
  DrawerParamList,
  'ViewExpenseList'
>;

const initialData: Expense[] = [
  { id: '1', category: 'Food', description: 'Lunch at Cafe', date: '2025-10-06', amount: -250 },
  { id: '2', category: 'Salary', description: 'October Salary', date: '2025-10-05', amount: 15000 },
  { id: '3', category: 'Travel', description: 'Uber ride', date: '2025-10-07', amount: -500 },
  { id: '4', category: 'Shopping', description: 'T-shirt', date: '2025-10-07', amount: -1200 },
];

const CATEGORY_COLORS: Record<string, string> = {
  Food: '#ff4d4d',
  Travel: '#ffcc00',
  Shopping: '#4db8ff',
  Bills: '#ff66b2',
  Salary: '#4dff88',
  Other: '#ffa64d',
};

const ViewExpenseList: React.FC = () => {
  const navigation = useNavigation<ViewExpenseListScreenProp>();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'Today' | 'Week' | 'Month' | 'Category' | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>(initialData);

  const handleDelete = (id: string) => {
    Alert.alert('Delete Expense', 'Are you sure you want to delete this expense?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setExpenses((prev) => prev.filter((e) => e.id !== id)),
      },
    ]);
  };

  const handleEdit = (id: string) => {
    Alert.alert('Edit', `Edit expense ${id}`);
  };

  const filteredExpenses = useMemo(() => {
    const q = search.trim().toLowerCase();
    let data = expenses;

    if (q.length) {
      data = data.filter((it) => it.description.toLowerCase().includes(q));
    }

    if (filter === 'Category') {
      data = data.filter((it) => it.category === 'Food');
    }

    return data;
  }, [expenses, search, filter]);

  const pieData = useMemo(() => {
    const categoryTotals = expenses.reduce((acc, exp) => {
      if (exp.amount < 0) {
        acc[exp.category] = (acc[exp.category] || 0) + Math.abs(exp.amount);
      }
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categoryTotals).map(([category, amount]) => ({
      name: category,
      amount,
      color: CATEGORY_COLORS[category] || CATEGORY_COLORS['Other'],
      legendFontColor: '#fff',
      legendFontSize: 14,
    }));
  }, [expenses]);

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.title}>Expenses</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddExpense')}>
            <Ionicons name="add-circle-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#ccc" />
          <TextInput
            placeholder="Search expenses..."
            placeholderTextColor="#ccc"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filterContainer}>
          {['Today', 'Week', 'Month', 'Category'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, filter === item && { backgroundColor: '#4db8ff' }]}
              onPress={() => setFilter(filter === item ? null : (item as any))}
            >
              <Text style={[styles.chipText, filter === item && { color: '#1e3c72', fontWeight: '700' }]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {expenses.length > 0 && (
          <View style={styles.chartContainer}>
            <PieChart
              data={pieData}
              width={Dimensions.get('window').width - 32}
              height={220}
              chartConfig={{
                backgroundColor: '#1e3c72',
                backgroundGradientFrom: '#2a5298',
                backgroundGradientTo: '#2a5298',
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                style: { borderRadius: 16 },
              }}
              accessor="amount"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>
        )}

        <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}>
          {filteredExpenses.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="receipt-outline" size={60} color="#ccc" />
              <Text style={styles.emptyText}>No expenses yet</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => navigation.navigate('AddExpense')}
              >
                <Text style={styles.addButtonText}>Add First Expense</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredExpenses.map((item) => {
              const iconName =
                item.category === 'Food'
                  ? 'fast-food-outline'
                  : item.category === 'Travel'
                  ? 'car-outline'
                  : item.category === 'Shopping'
                  ? 'bag-outline'
                  : item.category === 'Bills'
                  ? 'document-text-outline'
                  : 'wallet-outline';

              return (
                <View key={item.id} style={styles.rowFront}>
                  <Ionicons name={iconName} size={22} color="#fff" style={{ marginRight: 10 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.expenseDesc}>{item.description}</Text>
                    <Text style={styles.expenseDate}>{item.date}</Text>
                  </View>
                  <View style={styles.rightSection}>
                    <Text style={[styles.amount, { color: item.amount < 0 ? '#ff4d4d' : '#4dff88' }]}>
                      {item.amount < 0 ? `- ₹${Math.abs(item.amount)}` : `+ ₹${item.amount}`}
                    </Text>
                    <View style={styles.actionIcons}>
                      <TouchableOpacity onPress={() => handleEdit(item.id)}>
                        <Ionicons name="create-outline" size={18} color="#fff" style={styles.iconSpacing} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => handleDelete(item.id)}>
                        <Ionicons name="trash-outline" size={18} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ViewExpenseList;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    marginBottom: 10,
  },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginHorizontal: 16,
    paddingVertical: 6,
  },
  searchInput: { color: '#fff', fontSize: 16, marginLeft: 8, flex: 1 },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
    marginHorizontal: 16,
  },
  chip: {
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipText: { color: '#fff', fontSize: 14 },
  chartContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  rowFront: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
  },
  expenseDesc: { color: '#fff', fontSize: 16, fontWeight: '600' },
  expenseDate: { color: '#ccc', fontSize: 13, marginTop: 2 },
  amount: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  rightSection: { alignItems: 'flex-end' },
  actionIcons: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  iconSpacing: { marginRight: 8 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#ccc', fontSize: 18, marginVertical: 10 },
  addButton: { backgroundColor: '#82B1FF', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 14 },
  addButtonText: { color: '#1e3c72', fontSize: 16, fontWeight: '700' },
});
