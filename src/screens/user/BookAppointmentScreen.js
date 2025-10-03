import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DataService from '../../services/DataService';

export default function BookAppointmentScreen({ navigation }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [vaccines, setVaccines] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [selectedVaccine, setSelectedVaccine] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const user = await DataService.getCurrentUser();
      setCurrentUser(user);

      const availableVaccines = await DataService.getVaccines();
      setVaccines(availableVaccines.filter(v => v.available));

      const hospitalsList = await DataService.getHospitals();
      setHospitals(hospitalsList);
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load data');
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedVaccine) {
      Alert.alert('Required', 'Please select a vaccine');
      return;
    }

    if (!selectedHospital) {
      Alert.alert('Required', 'Please select a hospital');
      return;
    }

    if (!selectedDate) {
      Alert.alert('Required', 'Please select a preferred date');
      return;
    }

    setLoading(true);

    try {
      const appointmentData = {
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        userPhone: currentUser.phone,
        vaccineId: selectedVaccine.id,
        vaccineName: selectedVaccine.name,
        hospitalId: selectedHospital.id,
        hospitalName: selectedHospital.name,
        date: selectedDate,
        notes: notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const result = await DataService.bookAppointment(appointmentData);

      if (result.success) {
        Alert.alert(
          'Success',
          'Your appointment request has been submitted! Please wait for admin approval.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack()
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Failed to book appointment');
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      Alert.alert('Error', 'An error occurred while booking appointment');
    } finally {
      setLoading(false);
    }
  };

  const generateDateOptions = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Vaccine *</Text>
          {vaccines.length === 0 ? (
            <Text style={styles.emptyText}>No vaccines available</Text>
          ) : (
            vaccines.map((vaccine) => (
              <TouchableOpacity
                key={vaccine.id}
                style={[
                  styles.optionCard,
                  selectedVaccine?.id === vaccine.id && styles.selectedOption
                ]}
                onPress={() => setSelectedVaccine(vaccine)}
              >
                <View style={styles.optionContent}>
                  <Ionicons
                    name={selectedVaccine?.id === vaccine.id ? 'radio-button-on' : 'radio-button-off'}
                    size={24}
                    color={selectedVaccine?.id === vaccine.id ? '#4CAF50' : '#ccc'}
                  />
                  <View style={styles.optionInfo}>
                    <Text style={styles.optionTitle}>{vaccine.name}</Text>
                    <Text style={styles.optionSubtitle}>{vaccine.description}</Text>
                    {vaccine.ageGroup && (
                      <Text style={styles.optionMeta}>Age Group: {vaccine.ageGroup}</Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Hospital *</Text>
          {hospitals.length === 0 ? (
            <Text style={styles.emptyText}>No hospitals available</Text>
          ) : (
            hospitals.map((hospital) => (
              <TouchableOpacity
                key={hospital.id}
                style={[
                  styles.optionCard,
                  selectedHospital?.id === hospital.id && styles.selectedOption
                ]}
                onPress={() => setSelectedHospital(hospital)}
              >
                <View style={styles.optionContent}>
                  <Ionicons
                    name={selectedHospital?.id === hospital.id ? 'radio-button-on' : 'radio-button-off'}
                    size={24}
                    color={selectedHospital?.id === hospital.id ? '#4CAF50' : '#ccc'}
                  />
                  <View style={styles.optionInfo}>
                    <Text style={styles.optionTitle}>{hospital.name}</Text>
                    <Text style={styles.optionSubtitle}>{hospital.address}</Text>
                    {hospital.phone && (
                      <Text style={styles.optionMeta}>
                        <Ionicons name="call" size={12} /> {hospital.phone}
                      </Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferred Date *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateScroll}>
            {generateDateOptions().map((date) => {
              const dateObj = new Date(date);
              const isSelected = selectedDate === date;
              
              return (
                <TouchableOpacity
                  key={date}
                  style={[styles.dateCard, isSelected && styles.selectedDate]}
                  onPress={() => setSelectedDate(date)}
                >
                  <Text style={[styles.dateDay, isSelected && styles.selectedDateText]}>
                    {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                  </Text>
                  <Text style={[styles.dateNumber, isSelected && styles.selectedDateText]}>
                    {dateObj.getDate()}
                  </Text>
                  <Text style={[styles.dateMonth, isSelected && styles.selectedDateText]}>
                    {dateObj.toLocaleDateString('en-US', { month: 'short' })}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="Any special requirements or medical conditions..."
            placeholderTextColor="#999"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.bookButton, loading && styles.bookButtonDisabled]}
          onPress={handleBookAppointment}
          disabled={loading}
        >
          <Text style={styles.bookButtonText}>
            {loading ? 'Booking...' : 'Book Appointment'}
          </Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2196F3" />
          <Text style={styles.infoText}>
            Your appointment request will be reviewed by an admin. You will be notified once it's accepted or declined.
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
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 50,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    padding: 20,
  },
  optionCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  selectedOption: {
    borderColor: '#4CAF50',
    backgroundColor: '#f1f8f4',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  optionInfo: {
    marginLeft: 12,
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  optionMeta: {
    fontSize: 12,
    color: '#999',
  },
  dateScroll: {
    marginHorizontal: -5,
  },
  dateCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 5,
    minWidth: 70,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  selectedDate: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  dateDay: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
  },
  dateNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 4,
  },
  dateMonth: {
    fontSize: 12,
    color: '#666',
  },
  selectedDateText: {
    color: 'white',
  },
  notesInput: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    fontSize: 14,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 100,
  },
  bookButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  bookButtonDisabled: {
    opacity: 0.6,
  },
  bookButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  infoText: {
    fontSize: 13,
    color: '#1976d2',
    marginLeft: 10,
    flex: 1,
  },
});
