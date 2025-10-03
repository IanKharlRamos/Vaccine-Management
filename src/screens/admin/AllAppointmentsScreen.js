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

export default function AllAppointmentsScreen({ navigation }) {
  const [appointments, setAppointments] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const allAppointments = await DataService.getAppointments({});
      // Sort by date (upcoming first)
      allAppointments.sort((a, b) => new Date(a.date) - new Date(b.date));
      setAppointments(allAppointments);
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAppointments();
    setRefreshing(false);
  };

  const handleAcceptAppointment = (appointmentId) => {
    Alert.alert(
      'Accept Appointment',
      'Are you sure you want to accept this appointment request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: async () => {
            const result = await DataService.updateAppointmentStatus(appointmentId, 'accepted');
            if (result.success) {
              Alert.alert('Success', 'Appointment accepted successfully');
              loadAppointments();
            } else {
              Alert.alert('Error', 'Failed to accept appointment');
            }
          }
        }
      ]
    );
  };

  const handleDeclineAppointment = (appointmentId) => {
    Alert.alert(
      'Decline Appointment',
      'Are you sure you want to decline this appointment request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: async () => {
            const result = await DataService.updateAppointmentStatus(appointmentId, 'declined');
            if (result.success) {
              Alert.alert('Success', 'Appointment declined successfully');
              loadAppointments();
            } else {
              Alert.alert('Error', 'Failed to decline appointment');
            }
          }
        }
      ]
    );
  };

  const handleDeleteAppointment = (appointmentId) => {
    Alert.alert(
      'Delete Appointment',
      'Are you sure you want to delete this appointment?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const result = await DataService.deleteAppointment(appointmentId);
            if (result.success) {
              Alert.alert('Success', 'Appointment deleted successfully');
              loadAppointments();
            } else {
              Alert.alert('Error', 'Failed to delete appointment');
            }
          }
        }
      ]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'declined': return '#F44336';
      default: return '#757575';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Appointments</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {appointments.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color="#ccc" />
            <Text style={styles.emptyStateText}>No appointments yet</Text>
          </View>
        ) : (
          appointments.map((appointment) => (
            <View key={appointment.id} style={styles.appointmentCard}>
              <View style={styles.appointmentHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <Ionicons name="calendar" size={20} color="#2196F3" style={{ marginRight: 8 }} />
                  <Text style={styles.appointmentTitle}>Vaccine Appointment</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(appointment.status) }]}>
                  <Text style={styles.statusText}>{appointment.status}</Text>
                </View>
              </View>

              <View style={styles.appointmentBody}>
                <View style={styles.infoRow}>
                  <Ionicons name="person" size={20} color="#4CAF50" />
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>User</Text>
                    <Text style={styles.infoValue}>{appointment.userName}</Text>
                    {appointment.userEmail && (
                      <Text style={styles.infoMeta}>{appointment.userEmail}</Text>
                    )}
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="medical" size={20} color="#2196F3" />
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Vaccine</Text>
                    <Text style={styles.infoValue}>{appointment.vaccineName}</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="business" size={20} color="#FF9800" />
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Hospital</Text>
                    <Text style={styles.infoValue}>{appointment.hospitalName}</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="calendar" size={20} color="#9C27B0" />
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Appointment Date</Text>
                    <Text style={styles.infoValue}>
                      {new Date(appointment.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </Text>
                  </View>
                </View>

                {appointment.notes && (
                  <View style={styles.notesSection}>
                    <Text style={styles.notesLabel}>User Notes:</Text>
                    <Text style={styles.notesText}>{appointment.notes}</Text>
                  </View>
                )}
              </View>

              {appointment.status === 'pending' && (
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.acceptButton}
                    onPress={() => handleAcceptAppointment(appointment.id)}
                  >
                    <Ionicons name="checkmark-circle" size={18} color="white" style={{ marginRight: 4 }} />
                    <Text style={styles.actionButtonText}>Accept</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.declineButton}
                    onPress={() => handleDeclineAppointment(appointment.id)}
                  >
                    <Ionicons name="close-circle" size={18} color="white" style={{ marginRight: 4 }} />
                    <Text style={styles.actionButtonText}>Decline</Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={styles.appointmentFooter}>
                <Text style={styles.createdAt}>
                  Requested on {new Date(appointment.createdAt).toLocaleDateString()}
                </Text>
                
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteAppointment(appointment.id)}
                >
                  <Ionicons name="trash-outline" size={16} color="#d32f2f" style={{ marginRight: 4 }} />
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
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
  filterContainer: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: 'white',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 15,
  },
  appointmentCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  appointmentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  appointmentBody: {
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  infoMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  notesSection: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    marginBottom: 4,
  },
  notesText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  adminNotesSection: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#2196F3',
  },
  adminNotesLabel: {
    fontSize: 12,
    color: '#1976d2',
    fontWeight: '600',
    marginBottom: 4,
  },
  adminNotesText: {
    fontSize: 13,
    color: '#1565c0',
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 15,
    marginBottom: 10,
  },
  acceptButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  declineButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F44336',
    paddingVertical: 12,
    borderRadius: 8,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  appointmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  createdAt: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#ffebee',
  },
  deleteButtonText: {
    color: '#d32f2f',
    fontSize: 13,
    fontWeight: '600',
  },
});
