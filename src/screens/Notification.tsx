import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context'; // ✅ New import

type DrawerParamList = {
  Dashboard: undefined;
  AddExpense: undefined;
  Notification: undefined;
};

type NotificationScreenProp = DrawerNavigationProp<
  DrawerParamList,
  'Notification'
>;

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

const Notification = () => {
  const navigation = useNavigation<NotificationScreenProp>();
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      title: 'Expense Added',
      message: 'Your expense “Lunch at Subway” has been saved successfully.',
      time: '2 mins ago',
      read: false,
    },
    {
      id: '2',
      title: 'Reminder',
      message: 'You have not logged your expenses today.',
      time: '3 hrs ago',
      read: false,
    },
    {
      id: '3',
      title: 'Budget Alert',
      message: 'Your Food category has reached 80% of its budget.',
      time: 'Yesterday',
      read: true,
    },
  ]);

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  const renderItem = ({ item }: { item: NotificationItem }) => (
    <View style={[styles.notificationCard, item.read && styles.readCard]}>
      <Ionicons
        name={item.read ? 'notifications-outline' : 'notifications'}
        size={26}
        color={item.read ? '#ccc' : '#4db8ff'}
        style={{ marginRight: 12 }}
      />
      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.title,
            { color: item.read ? '#ccc' : '#fff' },
          ]}
        >
          {item.title}
        </Text>
        <Text
          style={[
            styles.message,
            { color: item.read ? '#999' : '#ddd' },
          ]}
        >
          {item.message}
        </Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#1e3c72', '#2a5298']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        {/* Header */}
        <View style={styles.header}>
           <TouchableOpacity
                     onPress={() => navigation.goBack()}
                   >
                     <Ionicons name="arrow-back-circle" size={28} color="#fff" />
                   </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <TouchableOpacity onPress={markAllAsRead}>
            <Ionicons name="checkmark-done-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Notification List */}
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 30,
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons
                name="notifications-off-outline"
                size={60}
                color="#fff"
              />
              <Text style={styles.emptyText}>No notifications yet</Text>
            </View>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Notification;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
  },
  readCard: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  message: {
    fontSize: 14,
    marginTop: 2,
  },
  time: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 10,
  },
});
