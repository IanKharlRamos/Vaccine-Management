import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Switch,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DataService from '../../services/DataService';

export default function VaccineListScreen({ navigation }) {
  const [vaccines, setVaccines] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadVaccines();
  }, []);

  const loadVaccines = async () => {
    try {
      const vaccineData = await DataService.getVaccines();
      setVaccines(vaccineData);
    } catch (error) {
      console.error('Error loading vaccines:', error);
      Alert.alert('Error', 'Failed to load vaccine data');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadVaccines();
    setRefreshing(false);
  };

  const toggleVaccineAvailability = async (vaccineId, currentStatus) => {
    try {
      const result = await DataService.updateVaccineAvailability(vaccineId, !currentStatus);
      if (result.success) {
        await loadVaccines();
        Alert.alert(
          'Success',
          `Vaccine availability updated successfully`
        );
      } else {
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update vaccine availability');
    }
  };

  const renderVaccineItem = ({ item }) => {
    return (
      <View style={styles.vaccineCard}>
        <View style={styles.vaccineHeader}>
          <View style={styles.vaccineIcon}>
            <Ionicons 
              name="medical" 
              size={24} 
              color={item.available ? '#4CAF50' : '#FF5722'} 
            />
          </View>
          <View style={styles.vaccineInfo}>
            <Text style={styles.vaccineName}>{item.name}</Text>
            <Text style={styles.vaccineAge}>Age Group: {item.ageGroup}</Text>
            <Text style={styles.vaccineDescription}>{item.description}</Text>
          </View>
        </View>
        
        <View style={styles.vaccineFooter}>
          <View style={styles.availabilityContainer}>
            <Text style={styles.availabilityLabel}>Available:</Text>
            <Switch
              value={item.available}
              onValueChange={() => toggleVaccineAvailability(item.id, item.available)}
              trackColor={{ false: '#FF5722', true: '#4CAF50' }}
              thumbColor={item.available ? '#fff' : '#fff'}
            />
          </View>
          <View style={[
            styles.statusBadge,
            { backgroundColor: item.available ? '#4CAF50' : '#FF5722' }
          ]}>
            <Text style={styles.statusText}>
              {item.available ? 'Available' : 'Unavailable'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="medical-outline" size={80} color="#ccc" />
      <Text style={styles.emptyTitle}>No Vaccines Found</Text>
      <Text style={styles.emptySubtitle}>
        Vaccine list will be populated from the system
      </Text>
    </View>
  );

  const availableCount = vaccines.filter(v => v.available).length;
  const totalCount = vaccines.length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vaccine Management</Text>
        <Text style={styles.subtitle}>
          {availableCount} of {totalCount} vaccines available
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{availableCount}</Text>
          <Text style={styles.statLabel}>Available</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalCount - availableCount}</Text>
          <Text style={styles.statLabel}>Unavailable</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalCount}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      <FlatList
        data={vaccines}
        renderItem={renderVaccineItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={EmptyState}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
    marginHorizontal: 5,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  listContainer: {
    padding: 20,
    paddingTop: 10,
  },
  vaccineCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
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
  vaccineHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  vaccineIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vaccineInfo: {
    flex: 1,
    marginLeft: 15,
  },
  vaccineName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  vaccineAge: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  vaccineDescription: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  vaccineFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  availabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availabilityLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 10,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 20,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 40,
  },
});
