# 💉 Vaccine Appointment Management System

A React Native mobile application for managing vaccine appointments with admin approval workflow.

## 📋 System Overview

This is a **vaccine appointment booking system** where:
- **Users** can book vaccine appointments for themselves at available hospitals
- **Admins** review and approve or decline appointment requests
- Real-time status tracking and notifications
- Simple, intuitive interface for both roles

---

## ✨ Features

### 👤 User Features
- ✅ Register and create account
- ✅ Book vaccine appointments (select vaccine, hospital, and date)
- ✅ View all appointments with status tracking
- ✅ Filter appointments by status (Pending, Approved, Declined, Completed)
- ✅ Cancel pending appointments
- ✅ Update profile information
- ✅ Dashboard with appointment statistics

### 👨‍💼 Admin Features
- ✅ Comprehensive dashboard with system statistics
- ✅ View all registered users
- ✅ Manage all appointments with filtering
- ✅ Approve or decline appointment requests with notes
- ✅ Mark approved appointments as completed
- ✅ View pending requests (notifications)
- ✅ Manage vaccine availability
- ✅ Generate reports

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Expo Go app on your mobile device (iOS or Android)

### Installation

```bash
# Navigate to project directory
cd "C:\Users\Lenovo\Desktop\Vaccine Management\VaccineManagement"

# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App
1. Install **Expo Go** on your mobile device
2. Run `npm start` in the project directory
3. Scan the QR code with your device camera (iOS) or Expo Go app (Android)
4. App will load on your device

---

## 🔐 Default Login Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Admin

### Test User Account
- **Username**: `user`
- **Password**: `user123`
- **Role**: User

**Note**: You can also create new user accounts via the Register screen.

---

## 📱 App Navigation

### User Navigation (Bottom Tabs)
1. **Dashboard** - View appointment overview and statistics
2. **Book** - Book new vaccine appointments
3. **Appointments** - View all your appointments
4. **Profile** - Manage your profile

### Admin Navigation (Bottom Tabs)
1. **Dashboard** - System overview
2. **Users** - View all registered users
3. **Appointments** - Manage all appointments
4. **Vaccines** - Manage vaccine availability
5. **Requests** - Pending appointment requests

---

## 🔄 Appointment Workflow

### User Flow:
1. **Login** → Access user dashboard
2. **Book Appointment** → Select vaccine, hospital, and preferred date
3. **Submit** → Appointment status: **Pending** (Orange)
4. **Wait** → Admin reviews the request
5. **Notification** → Status changes to **Approved** (Green) or **Declined** (Red)
6. **Visit Hospital** → If approved, attend on scheduled date
7. **Completed** → Admin marks as **Completed** (Blue) after vaccination

### Admin Flow:
1. **Login** → Access admin dashboard
2. **View Requests** → Check pending appointments in Requests tab
3. **Review Details** → See user info, vaccine, hospital, and date
4. **Approve/Decline** → Accept or reject with optional notes
5. **Monitor** → Track appointments in Appointments tab
6. **Complete** → Mark approved appointments as completed after vaccination

---

## 📊 Appointment Status

| Status | Color | Icon | Description |
|--------|-------|------|-------------|
| **Pending** | 🟠 Orange | ⏰ | Waiting for admin approval |
| **Approved** | 🟢 Green | ✓ | Approved, ready for vaccination |
| **Declined** | 🔴 Red | ✗ | Declined by admin |
| **Completed** | 🔵 Blue | ✓✓ | Vaccination completed |
| **Cancelled** | ⚫ Gray | 🚫 | Cancelled by user |

---

## 📂 Project Structure

```
VaccineManagement/
├── src/
│   ├── navigation/
│   │   └── AppNavigator.js              # Main navigation
│   ├── services/
│   │   └── DataService.js               # Data management & AsyncStorage
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.js           # Login for both roles
│   │   │   └── RegisterScreen.js        # User registration
│   │   ├── admin/
│   │   │   ├── AdminDashboard.js        # Admin home screen
│   │   │   ├── AllUsersScreen.js        # View all users
│   │   │   ├── AllAppointmentsScreen.js # Manage appointments
│   │   │   ├── RequestsScreen.js        # Pending requests
│   │   │   ├── VaccineListScreen.js     # Vaccine management
│   │   │   └── ReportsScreen.js         # Reports
│   │   └── user/
│   │       ├── UserDashboard.js         # User home screen
│   │       ├── BookAppointmentScreen.js # Book appointments
│   │       ├── MyAppointmentsScreen.js  # View appointments
│   │       └── UserProfileScreen.js     # User profile
├── App.js
├── package.json
├── QUICK_START.md                       # Quick start guide
├── SYSTEM_OVERVIEW.md                   # Detailed documentation
├── CHANGES_SUMMARY.md                   # System changes log
└── README.md                            # This file
```

---

## 🛠 Technology Stack

- **Framework**: React Native (Expo SDK 54.0.5)
- **Navigation**: React Navigation v7 (Stack + Bottom Tabs)
- **Storage**: AsyncStorage (local data persistence)
- **Icons**: Expo Vector Icons (Ionicons)
- **UI**: Custom React Native components
- **State**: React Hooks (useState, useEffect)

---

## 💾 Default Data

### Vaccines Available:
1. **BCG** - Tuberculosis vaccine (0-1 months)
2. **Hepatitis B** - (0-6 months)
3. **DPT** - Diphtheria, Pertussis, Tetanus (2-18 months)
4. **Polio** - Poliomyelitis (2-18 months)
5. **MMR** - Measles, Mumps, Rubella (12-15 months)
6. **Varicella** - Chickenpox (12-15 months) - Not Available

### Hospitals:
1. **City General Hospital** - 123 Main St, City Center
2. **Children's Medical Center** - 456 Oak Ave, Downtown

---

## 🎯 Key Functionalities

### User Capabilities:
- Register and login securely
- Browse available vaccines
- Select hospital from list
- Pick preferred appointment date (1-14 days ahead)
- Add special notes/requirements
- View appointment history with filters
- Cancel pending requests
- Update personal profile

### Admin Capabilities:
- View system-wide statistics
- Monitor all users and appointments
- Approve/decline requests with feedback
- Mark appointments as completed
- Manage vaccine availability
- Generate reports
- Track pending requests

---

## 📖 Documentation

For detailed guides, see:
- **QUICK_START.md** - Step-by-step user and admin guides
- **SYSTEM_OVERVIEW.md** - Complete system architecture and features
- **CHANGES_SUMMARY.md** - System transformation details

---

## 🧪 Testing

### Test as User:
1. Login with `user/user123`
2. Book a vaccine appointment
3. Check status in "My Appointments"
4. Wait for admin approval

### Test as Admin:
1. Login with `admin/admin123`
2. Check "Requests" tab for pending appointments
3. Approve or decline the request
4. Monitor in "Appointments" tab

---

## 🔧 Development

### Adding Features:
1. Create screen component in appropriate folder
2. Update navigation in `AppNavigator.js`
3. Add data operations in `DataService.js`
4. Follow existing patterns and styles

### Customization:
- Modify colors in screen StyleSheet
- Update default vaccines in `DataService.js`
- Add hospitals in `DataService.js` initialization
- Customize status colors and icons

---

## 📱 Compatibility

- **Expo SDK**: 54.0.5
- **React Native**: 0.81.4
- **Platform**: iOS & Android
- **Required**: Expo Go app on mobile device

---

## 🚨 Important Notes

### Security (Demo Version):
⚠️ This is a prototype/demo application:
- Passwords stored in plain text (use hashing in production)
- Local storage only (no server)
- No authentication tokens
- No API backend

### For Production:
- Implement JWT authentication
- Add backend API server
- Use secure password hashing
- Add push notifications
- Implement data validation
- Add error handling
- Deploy to app stores

---

## 🐛 Troubleshooting

### App won't start:
```bash
npm install
npm start -- --clear
```

### Can't login:
- Use exact credentials: `admin/admin123` or `user/user123`
- Select correct role during login
- Data auto-initializes on first launch

### Screens not loading:
- Check console for errors
- Verify all imports in `AppNavigator.js`
- Restart development server

---

## 📞 Support

Need help?
1. Check documentation files (QUICK_START.md, SYSTEM_OVERVIEW.md)
2. Review console logs in terminal
3. Enable React Native debugger (shake device)

---

## 📄 License

MIT License - Free to use for educational purposes

---

## 🎉 Getting Started

Ready to test? Follow these steps:

1. **Start the app**: `npm start`
2. **Scan QR code** with your device
3. **Login as user**: Book an appointment
4. **Login as admin**: Approve the appointment
5. **Check status updates** on both sides

**Enjoy the Vaccine Appointment Management System!** 💉✨

---

**Version**: 2.0.0  
**Last Updated**: October 1, 2025  
**System Type**: Personal Vaccine Appointment Booking with Admin Approval
