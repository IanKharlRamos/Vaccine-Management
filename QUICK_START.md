# Quick Start Guide - Vaccine Appointment System

## 🚀 Getting Started

### 1. Start the Application
```bash
npm start
```

### 2. Open on Your Device
- Install **Expo Go** app on your phone
- Scan the QR code that appears in the terminal
- The app will load on your device

---

## 👤 User Flow (How to Book an Appointment)

### Step 1: Login as User
- **Username**: `user`
- **Password**: `user123`
- **Role**: Select "User"

### Step 2: View Dashboard
- See your appointment statistics
- View recent appointments

### Step 3: Book an Appointment
1. Tap on **"Book Appointment"** button (or use Book tab)
2. Select a vaccine (e.g., "BCG", "Hepatitis B", "DPT", etc.)
3. Select a hospital (e.g., "City General Hospital")
4. Choose a preferred date (1-14 days ahead)
5. Add any notes (optional)
6. Tap **"Submit Appointment Request"**

### Step 4: Check Status
- Go to **"My Appointments"** tab
- Your appointment will show as **"Pending"** (Orange)
- Wait for admin approval

### Step 5: After Approval
- Status changes to **"Approved"** (Green) - You can go to the hospital
- Status changes to **"Declined"** (Red) - Check admin notes for reason
- Status changes to **"Completed"** (Blue) - Vaccination done

---

## 🔑 Admin Flow (How to Approve/Decline)

### Step 1: Login as Admin
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Select "Admin"

### Step 2: View Dashboard
- See system overview
- Total users, appointments, pending requests
- Quick access to all sections

### Step 3: Check Pending Requests
1. Tap on **"Requests"** tab (notification icon)
2. See all pending appointment requests
3. Review user details, vaccine, hospital, and date

### Step 4: Approve or Decline
**To Approve:**
1. Tap **"Approve"** button on the request
2. Confirm the action
3. Status changes to "Approved"

**To Decline:**
1. Tap **"Decline"** button
2. Enter a reason (optional)
3. Confirm
4. Status changes to "Declined"

### Step 5: View All Appointments
1. Go to **"Appointments"** tab
2. Filter by status (All, Pending, Approved, Completed, Declined)
3. For approved appointments, tap **"Mark as Completed"** after vaccination

### Step 6: View All Users
- Go to **"Users"** tab
- See all registered users
- View user details (name, email, phone, join date)

---

## 📱 App Features

### User Features:
- ✅ Book vaccine appointments
- ✅ Select preferred hospital and date
- ✅ View appointment status in real-time
- ✅ Cancel pending appointments
- ✅ Update profile information
- ✅ Dashboard with statistics

### Admin Features:
- ✅ Approve/Decline appointments with notes
- ✅ View all users and appointments
- ✅ Filter appointments by status
- ✅ Mark appointments as completed
- ✅ Manage vaccine availability
- ✅ Comprehensive dashboard

---

## 🎨 Understanding Status Colors

| Status | Color | Icon | Meaning |
|--------|-------|------|---------|
| Pending | 🟠 Orange | ⏰ | Waiting for admin approval |
| Approved | 🟢 Green | ✓ | Ready to go to hospital |
| Declined | 🔴 Red | ✗ | Request rejected |
| Completed | 🔵 Blue | ✓✓ | Vaccination done |
| Cancelled | ⚫ Gray | 🚫 | User cancelled |

---

## 🔄 Complete Workflow Example

### User Side:
1. **Register** → Create account (or login with `user/user123`)
2. **Dashboard** → View overview
3. **Book** → Select BCG vaccine + City General Hospital + Tomorrow
4. **Submit** → Request sent (Pending)
5. **Wait** → Check "My Appointments" for updates
6. **Notification** → Status changed to Approved
7. **Visit** → Go to hospital on scheduled date
8. **Done** → Admin marks as Completed

### Admin Side:
1. **Login** → Use `admin/admin123`
2. **Dashboard** → See 1 pending request
3. **Requests** → View the appointment details
4. **Review** → Check user: John Doe, BCG vaccine
5. **Approve** → Accept the appointment
6. **Monitor** → Track in Appointments tab
7. **Complete** → After vaccination, mark as completed

---

## 📋 Testing Checklist

### Test as User:
- [ ] Login with user credentials
- [ ] View dashboard statistics
- [ ] Book a new appointment
- [ ] View appointment in "My Appointments"
- [ ] See status update after admin action
- [ ] Update profile information
- [ ] Cancel a pending appointment

### Test as Admin:
- [ ] Login with admin credentials
- [ ] View system dashboard
- [ ] Check "Requests" for pending appointments
- [ ] Approve an appointment
- [ ] Decline an appointment with reason
- [ ] View all appointments with filters
- [ ] Mark approved appointment as completed
- [ ] View all registered users

---

## 🎯 Default Test Data

### Vaccines Available:
1. BCG (0-1 months)
2. Hepatitis B (0-6 months)
3. DPT (2-18 months)
4. Polio (2-18 months)
5. MMR (12-15 months)

### Hospitals:
1. City General Hospital - 123 Main St
2. Children's Medical Center - 456 Oak Ave

---

## ⚡ Quick Tips

1. **Pull to Refresh**: Swipe down on any list to refresh data
2. **Filter Appointments**: Use filter buttons to view specific statuses
3. **Admin Notes**: Check declined appointments for admin feedback
4. **User Notes**: Add special requirements when booking
5. **Date Selection**: Scroll horizontally to pick appointment date

---

## 🐛 Troubleshooting

### App won't load?
```bash
npm install
npm start -- --clear
```

### Can't login?
- Use exact credentials: `user/user123` or `admin/admin123`
- Make sure to select the correct role
- On first launch, data is auto-initialized

### No vaccines showing?
- Pull to refresh
- Restart the app
- Check console for errors

---

## 📞 Support

Need help? Check:
- `SYSTEM_OVERVIEW.md` - Complete system documentation
- Console logs - Check terminal for debug info
- React Native Debugger - Shake device → Enable debugging

---

**Ready to test! 🎉**

Start with the user flow to book an appointment, then switch to admin to approve it!
