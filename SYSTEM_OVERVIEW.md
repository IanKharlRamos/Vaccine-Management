# Vaccine Appointment Management System

## Overview
A React Native mobile application for managing vaccine appointments where users can book vaccination appointments and admins can approve or decline them.

## System Architecture

### User Roles
1. **Admin** - Manages the entire system, approves/declines appointments
2. **User** - Books vaccine appointments for themselves

### Key Features

#### For Users:
- Register and create an account
- View personal dashboard with appointment statistics
- Book vaccine appointments at available hospitals
- Select preferred vaccination date
- View all their appointments (pending, approved, declined, completed)
- Update profile information
- Cancel pending appointments

#### For Admins:
- View comprehensive dashboard with system statistics
- See all registered users
- View all appointments with filtering options
- Approve or decline appointment requests with optional notes
- Mark approved appointments as completed
- Manage vaccine availability
- View pending requests
- Generate reports

## Application Flow

### User Flow:
1. **Registration/Login** → User creates account or logs in
2. **Dashboard** → View appointment overview and statistics
3. **Book Appointment** → Select vaccine, hospital, and preferred date
4. **Submit Request** → Appointment goes to pending status
5. **Wait for Approval** → Admin reviews and approves/declines
6. **Get Notification** → User sees status update in their appointments
7. **Attend Appointment** → User goes to hospital on approved date
8. **Completion** → Admin marks appointment as completed

### Admin Flow:
1. **Login** → Admin logs into dashboard
2. **View Dashboard** → See system overview and statistics
3. **Review Requests** → Check pending appointment requests
4. **Approve/Decline** → Accept or reject with optional reason
5. **Monitor Appointments** → Track all appointments
6. **Mark Complete** → Update appointment status after vaccination
7. **Manage System** → Control vaccines, view users, generate reports

## Appointment Status Flow
```
pending → approved → completed
    ↓
declined
    ↓
cancelled (by user)
```

## Database Schema (AsyncStorage)

### Users
```javascript
{
  id: string,
  username: string,
  password: string,
  role: 'admin' | 'user',
  name: string,
  email: string,
  phone: string,
  address: string,
  createdAt: ISO string,
  updatedAt: ISO string
}
```

### Appointments
```javascript
{
  id: string,
  userId: string,
  userName: string,
  userEmail: string,
  userPhone: string,
  vaccineId: string,
  vaccineName: string,
  hospitalId: string,
  hospitalName: string,
  date: ISO string,
  notes: string,
  adminNotes: string,
  status: 'pending' | 'approved' | 'declined' | 'completed' | 'cancelled',
  createdAt: ISO string,
  updatedAt: ISO string
}
```

### Vaccines
```javascript
{
  id: string,
  name: string,
  description: string,
  ageGroup: string,
  available: boolean
}
```

### Hospitals
```javascript
{
  id: string,
  name: string,
  address: string,
  phone: string,
  email: string,
  location: { latitude: number, longitude: number },
  availableVaccines: string[]
}
```

## Screen Structure

### Authentication Screens
- **LoginScreen** - User/Admin login with role selection
- **RegisterScreen** - New user registration

### User Screens (src/screens/user/)
- **UserDashboard** - Personal dashboard with stats and recent appointments
- **BookAppointmentScreen** - Book new vaccine appointment
- **MyAppointmentsScreen** - View all personal appointments with filters
- **UserProfileScreen** - View and edit profile information

### Admin Screens (src/screens/admin/)
- **AdminDashboard** - System overview with comprehensive statistics
- **AllUsersScreen** - View all registered users
- **AllAppointmentsScreen** - Manage all appointments with filters and actions
- **RequestsScreen** - View and process pending appointment requests
- **VaccineListScreen** - Manage vaccine availability
- **ReportsScreen** - Generate and view system reports

## Navigation Structure

### Admin Bottom Tabs:
- Dashboard (Home)
- Users
- Appointments
- Vaccines
- Requests (Notifications)

### User Bottom Tabs:
- Dashboard (Home)
- Book (Book Appointment)
- Appointments (My Appointments)
- Profile

## Default Credentials

### Admin Account
- **Username**: admin
- **Password**: admin123

### Test User Account
- **Username**: user
- **Password**: user123

## Default Data

### Vaccines:
1. BCG - Tuberculosis vaccine (0-1 months)
2. Hepatitis B (0-6 months)
3. DPT - Diphtheria, Pertussis, Tetanus (2-18 months)
4. Polio (2-18 months)
5. MMR - Measles, Mumps, Rubella (12-15 months)
6. Varicella - Chickenpox vaccine (12-15 months) - Not Available

### Hospitals:
1. City General Hospital - 123 Main St, City Center
2. Children's Medical Center - 456 Oak Ave, Downtown

## Technical Stack
- **Framework**: React Native with Expo SDK 54.0.5
- **Navigation**: React Navigation v7 (Stack & Bottom Tabs)
- **Icons**: Expo Vector Icons (Ionicons)
- **Storage**: AsyncStorage for local data persistence
- **State Management**: React Hooks (useState, useEffect)

## Key Dependencies
```json
{
  "expo": "~54.0.5",
  "react": "19.1.0",
  "react-native": "0.81.4",
  "@react-navigation/native": "^7.1.17",
  "@react-navigation/stack": "^7.4.8",
  "@react-navigation/bottom-tabs": "^7.4.7",
  "@react-native-async-storage/async-storage": "^2.2.0",
  "react-native-safe-area-context": "^5.6.1",
  "react-native-screens": "^4.16.0"
}
```

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Or with cache clear
npm start -- --clear
```

## Running the App

1. Install Expo Go on your mobile device
2. Start the development server: `npm start`
3. Scan the QR code with your device
4. Login with admin or user credentials
5. Test the appointment booking and approval flow

## Key Features Implementation

### Appointment Booking Process:
1. User selects vaccine from available options
2. User selects hospital from list
3. User picks preferred date (1-14 days ahead)
4. User adds optional notes
5. System creates appointment with 'pending' status
6. Admin receives notification in Requests tab

### Appointment Approval Process:
1. Admin views pending request in Requests screen
2. Admin reviews user details, vaccine, hospital, and date
3. Admin can:
   - **Approve**: Appointment status → 'approved'
   - **Decline**: Appointment status → 'declined' (with reason)
4. User sees status update in their appointments
5. For approved appointments, admin can later mark as 'completed'

### Real-time Updates:
- Pull-to-refresh on all list screens
- Automatic status synchronization
- Instant UI updates after actions

## Color Scheme

### Status Colors:
- **Pending**: Orange (#FF9800)
- **Approved**: Green (#4CAF50)
- **Declined**: Red (#F44336)
- **Completed**: Blue (#2196F3)
- **Cancelled**: Gray (#757575)

### Role Colors:
- **Admin**: Blue (#2196F3)
- **User**: Green (#4CAF50)

## Security Considerations
⚠️ **Note**: This is a demo/prototype application
- Passwords are stored in plain text (use hashing in production)
- No server-side validation
- Data stored locally only
- No authentication tokens
- For production, implement:
  - JWT/OAuth authentication
  - Backend API with proper security
  - Encrypted storage
  - Input validation and sanitization
  - Rate limiting

## Future Enhancements
- Push notifications for appointment updates
- SMS/Email notifications
- Calendar integration
- QR code for appointment confirmation
- Vaccination certificate generation
- Multi-language support
- Dark mode
- Advanced search and filtering
- Export reports to PDF
- Appointment rescheduling
- Reminder system
- Rating and feedback system

## Troubleshooting

### App won't start:
```bash
npm install
npm start -- --clear
```

### Login issues:
- Ensure data is initialized (first app launch clears storage)
- Check console for authentication logs
- Verify credentials: admin/admin123 or user/user123

### Missing screens:
- Check navigation structure in AppNavigator.js
- Verify all imports are correct
- Ensure screen files exist in correct folders

## Project Structure
```
VaccineManagement/
├── src/
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.js
│   │   │   └── RegisterScreen.js
│   │   ├── admin/
│   │   │   ├── AdminDashboard.js
│   │   │   ├── AllUsersScreen.js
│   │   │   ├── AllAppointmentsScreen.js
│   │   │   ├── RequestsScreen.js
│   │   │   ├── VaccineListScreen.js
│   │   │   └── ReportsScreen.js
│   │   └── user/
│   │       ├── UserDashboard.js
│   │       ├── BookAppointmentScreen.js
│   │       ├── MyAppointmentsScreen.js
│   │       └── UserProfileScreen.js
│   └── services/
│       └── DataService.js
├── App.js
├── package.json
└── README.md
```

## Support & Documentation
For issues or questions, refer to:
- React Navigation: https://reactnavigation.org/
- Expo Documentation: https://docs.expo.dev/
- React Native: https://reactnative.dev/

## License
MIT License - Feel free to use for educational purposes

---
**Version**: 2.0.0  
**Last Updated**: October 1, 2025  
**System Type**: Vaccine Appointment Management  
**Platform**: React Native (iOS & Android)
