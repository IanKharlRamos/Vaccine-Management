import AsyncStorage from '@react-native-async-storage/async-storage';

class DataService {
  // Keys for AsyncStorage
  static KEYS = {
    USERS: 'users',
    CHILDREN: 'children',
    VACCINES: 'vaccines',
    HOSPITALS: 'hospitals',
    APPOINTMENTS: 'appointments',
    VACCINATION_RECORDS: 'vaccination_records',
    CURRENT_USER: 'current_user'
  };

  // Initialize default data
  static async initializeDefaultData() {
    try {
      console.log('Checking if data initialization is needed...');
      
      // Check if data already exists
      const existingUsers = await this.getData(this.KEYS.USERS);
      if (existingUsers && existingUsers.length > 0) {
        console.log('Data already exists, skipping initialization');
        return;
      }
      
      console.log('Initializing default data...');
      
      // Initialize default vaccines
      const defaultVaccines = [
        { id: '1', name: 'BCG', ageGroup: '0-1 months', available: true, description: 'Tuberculosis vaccine' },
        { id: '2', name: 'Hepatitis B', ageGroup: '0-6 months', available: true, description: 'Hepatitis B vaccine' },
        { id: '3', name: 'DPT', ageGroup: '2-18 months', available: true, description: 'Diphtheria, Pertussis, Tetanus' },
        { id: '4', name: 'Polio', ageGroup: '2-18 months', available: true, description: 'Poliomyelitis vaccine' },
        { id: '5', name: 'MMR', ageGroup: '12-15 months', available: true, description: 'Measles, Mumps, Rubella' },
        { id: '6', name: 'Varicella', ageGroup: '12-15 months', available: false, description: 'Chickenpox vaccine' }
      ];

      // Initialize default hospitals
      const defaultHospitals = [
        {
          id: '1',
          name: 'City General Hospital',
          address: '123 Main St, City Center',
          phone: '+1234567890',
          email: 'info@citygeneral.com',
          location: { latitude: 40.7128, longitude: -74.0060 },
          availableVaccines: ['1', '2', '3', '4', '5']
        },
        {
          id: '2',
          name: 'Children\'s Medical Center',
          address: '456 Oak Ave, Downtown',
          phone: '+1234567891',
          email: 'contact@childrenmedical.com',
          location: { latitude: 40.7589, longitude: -73.9851 },
          availableVaccines: ['1', '2', '3', '4', '5', '6']
        }
      ];

      // Initialize default users - using simple usernames and passwords
      const defaultUsers = [
        {
          id: 'admin1',
          username: 'admin',
          password: 'admin123',
          role: 'admin',
          name: 'System Administrator',
          email: 'admin@vaccinemanagement.com',
          createdAt: new Date().toISOString()
        },
        {
          id: 'user1',
          username: 'user',
          password: 'user123',
          role: 'user',
          name: 'John Doe',
          email: 'user@example.com',
          phone: '+1234567890',
          address: '123 Home St, City',
          createdAt: new Date().toISOString()
        }
      ];

      // Initialize all data
      console.log('Setting default data...');
      await this.setData(this.KEYS.VACCINES, defaultVaccines);
      await this.setData(this.KEYS.HOSPITALS, defaultHospitals);
      await this.setData(this.KEYS.USERS, defaultUsers);
      await this.setData(this.KEYS.APPOINTMENTS, []);
      
      console.log('Default data initialized successfully');
      
      // Log the created users for verification
      const users = await this.getData(this.KEYS.USERS);
      console.log('Available users:', users.map(u => ({ username: u.username, role: u.role })));
    } catch (error) {
      console.error('Error initializing default data:', error);
    }
  }

  // Generic data operations
  static async getData(key) {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Error getting data for key ${key}:`, error);
      return [];
    }
  }

  static async setData(key, data) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error(`Error setting data for key ${key}:`, error);
      return false;
    }
  }

  // User operations
  static async authenticateUser(username, password, role) {
    try {
      console.log(`Attempting to authenticate user: ${username}, role: ${role}`);
      const users = await this.getData(this.KEYS.USERS);
      console.log(`Total users in database: ${users.length}`);
      
      // Trim and normalize input
      const normalizedUsername = username.trim().toLowerCase();
      
      // Find user by username (case-insensitive) and role
      const user = users.find(u => 
        u.username.toLowerCase() === normalizedUsername && 
        u.role === role
      );
      
      if (!user) {
        console.log(`User not found with username: ${username} and role: ${role}`);
        return { success: false, message: 'User not found with the specified role' };
      }
      
      // Verify password
      if (user.password !== password) {
        console.log('Incorrect password');
        return { success: false, message: 'Incorrect password' };
      }
      
      console.log('Authentication successful for user:', user.username);
      await this.setData(this.KEYS.CURRENT_USER, user);
      return { success: true, user };
      
    } catch (error) {
      console.error('Authentication error:', error);
      return { 
        success: false, 
        message: error.message || 'An error occurred during authentication' 
      };
    }
  }

  static async registerUser(userData) {
    try {
      console.log('Registering new user:', { 
        username: userData.username, 
        role: userData.role,
        hasPassword: !!userData.password
      });
      
      if (!userData.password) {
        console.error('Registration failed: No password provided');
        return {
          success: false,
          message: 'Password is required.'
        };
      }

      // Get existing users
      const users = await this.getData(this.KEYS.USERS);
      console.log(`Current number of users: ${users.length}`);
      
      // Check if username already exists (case-insensitive)
      const normalizedUsername = userData.username.trim().toLowerCase();
      const existingUser = users.find(u => 
        u.username.toLowerCase() === normalizedUsername
      );
      
      if (existingUser) {
        console.log('Registration failed: Username already exists');
        return { 
          success: false, 
          message: 'Username already exists. Please choose a different username.' 
        };
      }

      // Create new user object with trimmed data
      const newUser = {
        id: Date.now().toString(),
        username: userData.username.trim(),
        password: userData.password, // Store password as is (in a real app, hash this!)
        name: userData.name?.trim() || '',
        email: userData.email?.trim()?.toLowerCase() || '',
        phone: userData.phone?.trim() || '',
        role: userData.role,
        address: userData.address?.trim() || '',
        createdAt: new Date().toISOString()
      };

      // Add the new user
      users.push(newUser);
      const success = await this.setData(this.KEYS.USERS, users);
      
      if (!success) {
        throw new Error('Failed to save user data');
      }

      // Verify the user was actually saved
      const updatedUsers = await this.getData(this.KEYS.USERS);
      const savedUser = updatedUsers.find(u => u.id === newUser.id);
      
      if (!savedUser) {
        throw new Error('Failed to verify user was saved');
      }
      
      console.log('User registered successfully:', { 
        id: newUser.id,
        username: newUser.username, 
        role: newUser.role,
        totalUsers: updatedUsers.length
      });
      
      return { 
        success: true, 
        user: newUser,
        message: 'Registration successful! You can now log in.'
      };
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        message: error.message || 'Registration error. Please try again.' 
      };
    }
  }

  static async getCurrentUser() {
    return await this.getData(this.KEYS.CURRENT_USER);
  }

  static async logout() {
    await AsyncStorage.removeItem(this.KEYS.CURRENT_USER);
  }

  // Get all users (for admin)
  static async getUsers() {
    return await this.getData(this.KEYS.USERS);
  }

  // Update user profile
  static async updateUser(userId, updateData) {
    try {
      const users = await this.getData(this.KEYS.USERS);
      const index = users.findIndex(user => user.id === userId);
      if (index !== -1) {
        users[index] = { ...users[index], ...updateData, updatedAt: new Date().toISOString() };
        await this.setData(this.KEYS.USERS, users);
        
        // Update current user if it's the same user
        const currentUser = await this.getCurrentUser();
        if (currentUser && currentUser.id === userId) {
          await this.setData(this.KEYS.CURRENT_USER, users[index]);
        }
        
        return { success: true, user: users[index] };
      }
      return { success: false, message: 'User not found' };
    } catch (error) {
      return { success: false, message: 'Error updating user' };
    }
  }


  // Vaccine operations
  static async getVaccines() {
    return await this.getData(this.KEYS.VACCINES);
  }

  static async updateVaccineAvailability(vaccineId, available) {
    try {
      const vaccines = await this.getData(this.KEYS.VACCINES);
      const index = vaccines.findIndex(vaccine => vaccine.id === vaccineId);
      if (index !== -1) {
        vaccines[index].available = available;
        await this.setData(this.KEYS.VACCINES, vaccines);
        return { success: true };
      }
      return { success: false, message: 'Vaccine not found' };
    } catch (error) {
      return { success: false, message: 'Error updating vaccine' };
    }
  }

  // Hospital operations
  static async getHospitals() {
    return await this.getData(this.KEYS.HOSPITALS);
  }

  static async addHospital(hospitalData) {
    try {
      const hospitals = await this.getData(this.KEYS.HOSPITALS);
      const newHospital = {
        id: Date.now().toString(),
        ...hospitalData,
        createdAt: new Date().toISOString()
      };
      hospitals.push(newHospital);
      await this.setData(this.KEYS.HOSPITALS, hospitals);
      return { success: true, hospital: newHospital };
    } catch (error) {
      return { success: false, message: 'Error adding hospital' };
    }
  }

  static async updateHospital(hospitalId, updateData) {
    try {
      const hospitals = await this.getData(this.KEYS.HOSPITALS);
      const index = hospitals.findIndex(hospital => hospital.id === hospitalId);
      if (index !== -1) {
        hospitals[index] = { ...hospitals[index], ...updateData };
        await this.setData(this.KEYS.HOSPITALS, hospitals);
        return { success: true, hospital: hospitals[index] };
      }
      return { success: false, message: 'Hospital not found' };
    } catch (error) {
      return { success: false, message: 'Error updating hospital' };
    }
  }

  static async deleteHospital(hospitalId) {
    try {
      const hospitals = await this.getData(this.KEYS.HOSPITALS);
      const filteredHospitals = hospitals.filter(hospital => hospital.id !== hospitalId);
      await this.setData(this.KEYS.HOSPITALS, filteredHospitals);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Error deleting hospital' };
    }
  }

  // Appointment operations
  static async bookAppointment(appointmentData) {
    try {
      const appointments = await this.getData(this.KEYS.APPOINTMENTS);
      const newAppointment = {
        id: Date.now().toString(),
        ...appointmentData,
        createdAt: new Date().toISOString()
      };
      appointments.push(newAppointment);
      await this.setData(this.KEYS.APPOINTMENTS, appointments);
      return { success: true, appointment: newAppointment };
    } catch (error) {
      return { success: false, message: 'Error booking appointment' };
    }
  }

  // Update appointment
  static async updateAppointment(appointmentId, updatedData) {
    try {
      const appointments = await this.getData(this.KEYS.APPOINTMENTS);
      const index = appointments.findIndex(apt => apt.id === appointmentId);
      if (index !== -1) {
        appointments[index] = {
          ...appointments[index],
          ...updatedData,
          updatedAt: new Date().toISOString()
        };
        await this.setData(this.KEYS.APPOINTMENTS, appointments);
        return { success: true, appointment: appointments[index] };
      }
      return { success: false, message: 'Appointment not found' };
    } catch (error) {
      return { success: false, message: 'Error updating appointment' };
    }
  }

  // Update appointment status (for admin approval/decline)
  static async updateAppointmentStatus(appointmentId, status, adminNotes = '') {
    try {
      const appointments = await this.getData(this.KEYS.APPOINTMENTS);
      const index = appointments.findIndex(apt => apt.id === appointmentId);
      if (index !== -1) {
        appointments[index].status = status;
        appointments[index].updatedAt = new Date().toISOString();
        if (adminNotes) {
          appointments[index].adminNotes = adminNotes;
        }
        await this.setData(this.KEYS.APPOINTMENTS, appointments);
        return { success: true, appointment: appointments[index] };
      }
      return { success: false, message: 'Appointment not found' };
    } catch (error) {
      return { success: false, message: 'Error updating appointment status' };
    }
  }

  // Update appointment status (for admin approval/decline)
  static async updateAppointmentStatus(appointmentId, status, adminNotes = '') {
    try {
      const appointments = await this.getData(this.KEYS.APPOINTMENTS);
      const index = appointments.findIndex(apt => apt.id === appointmentId);
      if (index !== -1) {
        appointments[index].status = status;
        appointments[index].updatedAt = new Date().toISOString();
        if (adminNotes) {
          appointments[index].adminNotes = adminNotes;
        }
        await this.setData(this.KEYS.APPOINTMENTS, appointments);
        return { success: true, appointment: appointments[index] };
      }
      return { success: false, message: 'Appointment not found' };
    } catch (error) {
      return { success: false, message: 'Error updating appointment status' };
    }
  }

  // Delete appointment
  static async deleteAppointment(appointmentId) {
    try {
      const appointments = await this.getData(this.KEYS.APPOINTMENTS);
      const filteredAppointments = appointments.filter(apt => apt.id !== appointmentId);
      await this.setData(this.KEYS.APPOINTMENTS, filteredAppointments);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Error deleting appointment' };
    }
  }

  static async getAppointments(filters = {}) {
    try {
      let appointments = await this.getData(this.KEYS.APPOINTMENTS);
      
      if (filters.userId) {
        appointments = appointments.filter(apt => apt.userId === filters.userId);
      }
      if (filters.hospitalId) {
        appointments = appointments.filter(apt => apt.hospitalId === filters.hospitalId);
      }
      
      return appointments;
    } catch (error) {
      return [];
    }
  }

  // Vaccination record operations
  static async addVaccinationRecord(recordData) {
    try {
      const records = await this.getData(this.KEYS.VACCINATION_RECORDS);
      const newRecord = {
        id: Date.now().toString(),
        ...recordData,
        createdAt: new Date().toISOString()
      };
      records.push(newRecord);
      await this.setData(this.KEYS.VACCINATION_RECORDS, records);
      return { success: true, record: newRecord };
    } catch (error) {
      return { success: false, message: 'Error adding vaccination record' };
    }
  }

  static async getVaccinationRecords(filters = {}) {
    try {
      let records = await this.getData(this.KEYS.VACCINATION_RECORDS);
      
      if (filters.childId) {
        records = records.filter(record => record.childId === filters.childId);
      }
      if (filters.userId) {
        records = records.filter(record => record.userId === filters.userId);
      }
      if (filters.hospitalId) {
        records = records.filter(record => record.hospitalId === filters.hospitalId);
      }
      
      return records;
    } catch (error) {
      return [];
    }
  }

  // Report generation
  static async generateReport(type, filters = {}) {
    try {
      const records = await this.getVaccinationRecords();
      const children = await this.getChildren();
      const vaccines = await this.getVaccines();
      
      let reportData = [];
      
      switch (type) {
        case 'daily':
          const today = new Date().toDateString();
          reportData = records.filter(record => 
            new Date(record.vaccinationDate).toDateString() === today
          );
          break;
        case 'weekly':
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          reportData = records.filter(record => 
            new Date(record.vaccinationDate) >= weekAgo
          );
          break;
        case 'monthly':
          const monthAgo = new Date();
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          reportData = records.filter(record => 
            new Date(record.vaccinationDate) >= monthAgo
          );
          break;
        default:
          reportData = records;
      }
      
      return {
        success: true,
        data: reportData,
        summary: {
          totalVaccinations: reportData.length,
          uniqueChildren: [...new Set(reportData.map(r => r.childId))].length,
          vaccineTypes: [...new Set(reportData.map(r => r.vaccineId))].length
        }
      };
    } catch (error) {
      return { success: false, message: 'Error generating report' };
    }
  }
}

export default DataService;
