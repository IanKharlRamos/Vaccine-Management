import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import DataService from '../../services/DataService';

export default function EditAppointmentScreen({ navigation, route }) {
  const { appointment } = route.params;
  
  const [vaccines, setVaccines] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [selectedVaccine, setSelectedVaccine] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date(appointment.date));
  const [notes, setNotes] = useState(appointment.notes || '');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [vaccineList, hospitalList] = await Promise.all([
        DataService.getVaccines(),
        DataService.getHospitals()
      ]);
      
      const availableVaccines = vaccineList.filter(v => v.available);
      setVaccines(availableVaccines);
      setHospitals(hospitalList);
      
      // Set currently selected items
      const currentVaccine = availableVaccines.find(v => v.id === appointment.vaccineId);
      const currentHospital = hospitalList.find(h => h.id === appointment.hospitalId);
      
      setSelectedVaccine(currentVaccine);
      setSelectedHospital(currentHospital);
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load data');
    }
  };

  const handleUpdateAppointment = async () => {
    if (!selectedVaccine || !selectedHospital || !selectedDate) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const currentUser = await DataService.getCurrentUser();
      
      const updatedData = {
        vaccineId: selectedVaccine.id,
        vaccineName: selectedVaccine.name,
        hospitalId: selectedHospital.id,
        hospitalName: selectedHospital.name,
        date: selectedDate.toISOString(),
        notes: notes
      };

      const result = await DataService.updateAppointment(appointment.id, updatedData);

      if (result.success) {
        Alert.alert(
          'Success',
          'Your appointment has been updated successfully!',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack()
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Failed to update appointment');
      }
    } catch (error) {
      console.error('Error updating appointment:', error);
      Alert.alert('Error', 'An error occurred while updating the appointment');
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (event, date) => {
    setShowDatePicker(false);
    if (date) {
      setSelectedDate(date);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Appointment</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Vaccine</Text>
          {vaccines.map((vaccine) => (
            <TouchableOpacity
              key={vaccine.id}
              style={[
                styles.optionCard,
                selectedVaccine?.id === vaccine.id && styles.selectedCard
              ]}
              onPress={() => setSelectedVaccine(vaccine)}
            >
              <View style={styles.optionContent}>
                <Ionicons
                  name={selectedVaccine?.id === vaccine.id ? 'radio-button-on' : 'radio-button-off'}
                  size={24}
                  color={selectedVaccine?.id === vaccine.id ? '#4CAF50' : '#999'}
                />
                <View style={styles.optionInfo}>
                  <Text style={styles.optionTitle}>{vaccine.name}</Text>
                  <Text style={styles.optionSubtitle}>{vaccine.description}</Text>
                  <Text style={styles.optionMeta}>Age Group: {vaccine.ageGroup}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Hospital</Text>
          {hospitals.map((hospital) => (
            <TouchableOpacity
              key={hospital.id}
              style={[
                styles.optionCard,
                selectedHospital?.id === hospital.id && styles.selectedCard
              ]}
              onPress={() => setSelectedHospital(hospital)}
            >
              <View style={styles.optionContent}>
                <Ionicons
                  name={selectedHospital?.id === hospital.id ? 'radio-button-on' : 'radio-button-off'}
                  size={24}
                  color={selectedHospital?.id === hospital.id ? '#4CAF50' : '#999'}
                />
                <View style={styles.optionInfo}>
                  <Text style={styles.optionTitle}>{hospital.name}</Text>
                  <Text style={styles.optionSubtitle}>{hospital.address}</Text>
                  <Text style={styles.optionMeta}>{hospital.phone}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar-outline" size={24} color="#4CAF50" />
            <Text style={styles.dateButtonText}>
              {selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="default"
              onChange={onDateChange}
              minimumDate={new Date()}
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="Enter any additional notes or special requirements..."
            multiline
            numberOfLines={4}
            value={notes}
            onChangeText={setNotes}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.updateButton, loading && styles.updateButtonDisabled]}
          onPress={handleUpdateAppointment}
          disabled={loading}
        >
          <Text style={styles.updateButtonText}>
            {loading ? 'Updating...' : 'Update Appointment'}
          </Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2196F3" />
          <Text style={styles.infoText}>
            Your appointment will be updated immediately. Make sure to arrive at the hospital on your selected date.
          </Text>
        </View>
      </ScrollView>
    </View>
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
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  optionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  selectedCard: {
    borderColor: '#4CAF50',
    backgroundColor: '#f1f8f4',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  optionInfo: {
    flex: 1,
    marginLeft: 12,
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
    fontSize: 13,
    color: '#999',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  notesInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    minHeight: 100,
  },
  updateButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  updateButtonDisabled: {
    backgroundColor: '#ccc',
  },
  updateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#1976d2',
    lineHeight: 20,
  },
});
