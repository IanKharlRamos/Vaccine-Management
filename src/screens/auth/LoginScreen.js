import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DataService from '../../services/DataService';

export default function LoginScreen({ route, navigation }) {
  // Initialize with route params if coming from registration
  const [username, setUsername] = useState(route.params?.username || '');
  const [password, setPassword] = useState(route.params?.password || '');
  const [role, setRole] = useState(route.params?.role || 'user');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Initialize default data on first load
    DataService.initializeDefaultData();
  }, []);

  const handleLogin = async () => {
    // Reset error
    setError('');
    
    // Trim inputs
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    
    // Validate inputs
    if (!trimmedUsername) {
      setError('Please enter your username');
      return;
    }
    
    if (!trimmedPassword) {
      setError('Please enter your password');
      return;
    }
    
    if (!role) {
      setError('Please select a role');
      return;
    }

    setLoading(true);
    
    try {
      console.log('Attempting login with:', { 
        username: trimmedUsername, 
        role,
        passwordLength: trimmedPassword.length 
      });
      
      const result = await DataService.authenticateUser(trimmedUsername, trimmedPassword, role);
      
      if (result.success) {
        console.log('Login successful, navigating to dashboard...');
        // Navigate based on role
        const routeMap = {
          admin: 'AdminTabs',
          user: 'UserTabs'
        };
        
        const targetRoute = routeMap[role];
        if (targetRoute) {
          // Clear navigation stack and replace with the appropriate tab navigator
          navigation.reset({
            index: 0,
            routes: [{ name: targetRoute }],
          });
        } else {
          throw new Error('Invalid role specified');
        }
      } else {
        console.log('Login failed:', result.message);
        setError(result.message || 'Invalid username or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = [
    { key: 'user', label: 'User', icon: 'person', color: '#4CAF50' },
    { key: 'admin', label: 'Admin', icon: 'shield', color: '#2196F3' }
  ];
  
  // Update role when changed
  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setError(''); // Clear any previous errors when changing role
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="medical" size={60} color="#2196F3" />
          </View>
          <Text style={styles.title}>Vaccine Management</Text>
          <Text style={styles.subtitle}>Keeping children healthy and safe</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Select Role</Text>
          <View style={styles.roleContainer}>
            {roleOptions.map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.roleButton,
                  role === option.key && {
                    ...styles.roleButtonActive, 
                    borderColor: option.color,
                    backgroundColor: `${option.color}15`
                  }
                ]}
                onPress={() => handleRoleChange(option.key)}
                disabled={loading}
              >
                <Ionicons 
                  name={option.icon} 
                  size={22} 
                  color={role === option.key ? option.color : '#666'} 
                />
                <Text style={[
                  styles.roleText,
                  role === option.key && { 
                    color: option.color,
                    fontWeight: '600'
                  }
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor="#999"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              editable={!loading}
              returnKeyType="go"
              onSubmitEditing={handleLogin}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
              disabled={loading}
            >
              <Ionicons 
                name={showPassword ? "eye-outline" : "eye-off-outline"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
          </View>

          {error ? (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle" size={16} color="#dc3545" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[
              styles.loginButton, 
              { 
                backgroundColor: roleOptions.find(r => r.key === role)?.color,
                opacity: loading ? 0.7 : 1
              }
            ]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.loginButtonText}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerLink}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.registerText}>
              Don't have an account? <Text style={styles.registerTextBold}>Register</Text>
            </Text>
          </TouchableOpacity>

          {/* Demo credentials info */}
          <View style={styles.demoInfo}>
            <Text style={styles.demoText}>Create new User accounts via Register</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  roleButton: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f9fa',
  },
  roleButtonActive: {
    backgroundColor: '#f0f8ff',
    borderWidth: 2,
  },
  roleText: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#f8f9fa',
  },
  inputIcon: {
    marginLeft: 15,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  eyeIcon: {
    padding: 15,
  },
  
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fde8e8',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  
  errorText: {
    color: '#dc3545',
    marginLeft: 8,
    fontSize: 14,
  },
  loginButton: {
    height: 52,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  registerLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  registerText: {
    fontSize: 14,
    color: '#666',
  },
  registerTextBold: {
    fontWeight: '600',
    color: '#2196F3',
  },
  demoInfo: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 5,
  },
  demoText: {
    fontSize: 12,
    color: '#1976d2',
    marginBottom: 2,
  },
});
