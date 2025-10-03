import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DataService from '../../services/DataService';

export default function AdminDashboard({ navigation }) {
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    availableVaccines: 0,
    totalVaccines: 0
  });
  const [refreshing, setRefreshing] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    loadDashboardData();
    getCurrentUser();
  }, []);

  const getCurrentUser = async () => {
    const user = await DataService.getCurrentUser();
    setCurrentUser(user);
  };

  const loadDashboardData = async () => {
    try {
      const [users, allAppointments, vaccines] = await Promise.all([
        DataService.getUsers(),
        DataService.getAppointments({}),
        DataService.getVaccines()
      ]);

      // Filter users (exclude admins)
      const regularUsers = users.filter(u => u.role === 'user');

      // Calculate today's appointments
      const today = new Date().toDateString();
      const todayAppointments = allAppointments.filter(a => 
        new Date(a.date).toDateString() === today
      );

      // Calculate available vaccines
      const availableVaccines = vaccines.filter(vaccine => vaccine.available);

      setDashboardData({
        totalUsers: regularUsers.length,
        totalAppointments: allAppointments.length,
        todayAppointments: todayAppointments.length,
        availableVaccines: availableVaccines.length,
        totalVaccines: vaccines.length
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await DataService.logout();
            navigation.replace('Login');
          }
        }
      ]
    );
  };

  const StatCard = ({ title, value, icon, color, onPress }) => (
    <TouchableOpacity style={[styles.statCard, { borderLeftColor: color }]} onPress={onPress}>
      <View style={styles.statContent}>
        <View style={styles.statTextContainer}>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
        </View>
        <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>
      </View>
    </TouchableOpacity>
  );

  const QuickAction = ({ title, icon, color, onPress }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <View style={[styles.quickActionIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.quickActionText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.adminName}>{currentUser?.name || 'Admin'}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#FF5722" />
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Overview</Text>
        
        <View style={styles.statsGrid}>
          <StatCard
            title="Total Users"
            value={dashboardData.totalUsers}
            icon="people"
            color="#4CAF50"
            onPress={() => navigation.navigate('Users')}
          />
          
          <StatCard
            title="Total Appointments"
            value={dashboardData.totalAppointments}
            icon="calendar"
            color="#2196F3"
            onPress={() => navigation.navigate('Appointments')}
          />
          
          <StatCard
            title="Today's Appointments"
            value={dashboardData.todayAppointments}
            icon="today"
            color="#FF9800"
            onPress={() => navigation.navigate('Appointments')}
          />
          
          <StatCard
            title="Available Vaccines"
            value={`${dashboardData.availableVaccines}/${dashboardData.totalVaccines}`}
            icon="medical"
            color="#9C27B0"
            onPress={() => navigation.navigate('Vaccines')}
          />
        </View>
      </View>

      <View style={styles.quickActionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <View style={styles.quickActionsGrid}>
          <QuickAction
            title="View All Users"
            icon="people-outline"
            color="#4CAF50"
            onPress={() => navigation.navigate('Users')}
          />
          
          <QuickAction
            title="All Appointments"
            icon="calendar-outline"
            color="#2196F3"
            onPress={() => navigation.navigate('Appointments')}
          />
          
          <QuickAction
            title="Manage Vaccines"
            icon="medical-outline"
            color="#9C27B0"
            onPress={() => navigation.navigate('Vaccines')}
          />
          
          <QuickAction
            title="Generate Reports"
            icon="document-text-outline"
            color="#607D8B"
            onPress={() => navigation.navigate('Reports')}
          />
        </View>
      </View>

      <View style={styles.recentActivity}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <View style={styles.activityCard}>
          <Ionicons name="information-circle" size={20} color="#2196F3" />
          <Text style={styles.activityText}>
            System is running smoothly. {dashboardData.totalAppointments} appointments booked.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: 'white',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
  },
  adminName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  logoutButton: {
    padding: 10,
  },
  statsContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statsGrid: {
    gap: 15,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statTextContainer: {
    flex: 1,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionsContainer: {
    padding: 20,
    paddingTop: 0,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAction: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  recentActivity: {
    padding: 20,
    paddingTop: 0,
  },
  activityCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  activityText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 14,
    color: '#666',
  },
});
