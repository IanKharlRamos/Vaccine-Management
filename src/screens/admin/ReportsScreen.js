import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DataService from '../../services/DataService';

export default function ReportsScreen({ navigation }) {
  const [reportData, setReportData] = useState({
    daily: { count: 0, children: 0 },
    weekly: { count: 0, children: 0 },
    monthly: { count: 0, children: 0 }
  });

  useEffect(() => {
    loadReportData();
  }, []);

  const loadReportData = async () => {
    try {
      const [daily, weekly, monthly] = await Promise.all([
        DataService.generateReport('daily'),
        DataService.generateReport('weekly'),
        DataService.generateReport('monthly')
      ]);

      setReportData({
        daily: daily.success ? daily.summary : { count: 0, children: 0 },
        weekly: weekly.success ? weekly.summary : { count: 0, children: 0 },
        monthly: monthly.success ? monthly.summary : { count: 0, children: 0 }
      });
    } catch (error) {
      console.error('Error loading report data:', error);
    }
  };

  const exportReport = (type) => {
    Alert.alert(
      'Export Report',
      `Export ${type} report as Excel file?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Export',
          onPress: () => {
            // In a real app, this would generate and share an Excel file
            Alert.alert('Success', `${type} report exported successfully!`);
          }
        }
      ]
    );
  };

  const ReportCard = ({ title, period, data, onExport }) => (
    <View style={styles.reportCard}>
      <View style={styles.reportHeader}>
        <Text style={styles.reportTitle}>{title}</Text>
        <TouchableOpacity
          style={styles.exportButton}
          onPress={() => onExport(period)}
        >
          <Ionicons name="download-outline" size={20} color="#2196F3" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.reportStats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{data.totalVaccinations || 0}</Text>
          <Text style={styles.statLabel}>Vaccinations</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{data.uniqueChildren || 0}</Text>
          <Text style={styles.statLabel}>Children</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{data.vaccineTypes || 0}</Text>
          <Text style={styles.statLabel}>Vaccine Types</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vaccination Reports</Text>
        <TouchableOpacity onPress={loadReportData}>
          <Ionicons name="refresh" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <ReportCard
          title="Daily Report"
          period="daily"
          data={reportData.daily}
          onExport={exportReport}
        />
        
        <ReportCard
          title="Weekly Report"
          period="weekly"
          data={reportData.weekly}
          onExport={exportReport}
        />
        
        <ReportCard
          title="Monthly Report"
          period="monthly"
          data={reportData.monthly}
          onExport={exportReport}
        />

        <View style={styles.exportAllContainer}>
          <TouchableOpacity
            style={styles.exportAllButton}
            onPress={() => exportReport('complete')}
          >
            <Ionicons name="document-text" size={24} color="white" />
            <Text style={styles.exportAllText}>Export Complete Report</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  reportCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  exportButton: {
    padding: 8,
  },
  reportStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  exportAllContainer: {
    marginTop: 20,
  },
  exportAllButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 10,
  },
  exportAllText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
