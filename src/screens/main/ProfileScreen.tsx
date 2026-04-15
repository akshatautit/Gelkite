import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { AuthContext } from '../../context/AuthContext';

const ProfileScreen = () => {
  const { signOut } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Profile</Text>
        
        <View style={styles.headerCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>AC</Text>
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Text style={styles.editIcon}>✎</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>Alex Carter</Text>
          <Text style={styles.role}>Senior Support Specialist</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ACCOUNT INFORMATION</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoTitleContainer}>
                <Text style={styles.infoEmoji}>📧</Text>
                <Text style={styles.infoLabel}>Email</Text>
              </View>
              <Text style={styles.infoValue}>alex.carter@gelkite.com</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoTitleContainer}>
                <Text style={styles.infoEmoji}>🆔</Text>
                <Text style={styles.infoLabel}>Agent ID</Text>
              </View>
              <Text style={styles.infoValue}>#AGT-8824</Text>
            </View>
            <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
              <View style={styles.infoTitleContainer}>
                <Text style={styles.infoEmoji}>🌎</Text>
                <Text style={styles.infoLabel}>Timezone</Text>
              </View>
              <Text style={styles.infoValue}>GMT+5:30</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PREFERENCES</Text>
          <View style={styles.infoCard}>
            <TouchableOpacity style={styles.menuRow}>
              <View style={styles.infoTitleContainer}>
                <Text style={styles.infoEmoji}>🔔</Text>
                <Text style={styles.infoLabel}>Notifications</Text>
              </View>
              <Text style={styles.arrowIcon}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuRow}>
              <View style={styles.infoTitleContainer}>
                <Text style={styles.infoEmoji}>🔒</Text>
                <Text style={styles.infoLabel}>Security</Text>
              </View>
              <Text style={styles.arrowIcon}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.menuRow, { borderBottomWidth: 0 }]}>
              <View style={styles.infoTitleContainer}>
                <Text style={styles.infoEmoji}>🌓</Text>
                <Text style={styles.infoLabel}>Appearance</Text>
              </View>
              <Text style={styles.infoValue}>Light</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
        
        <Text style={styles.versionText}>Version 1.0.4 (Build 42)</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContent: { padding: 20 },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 24,
  },
  headerCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 30,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarPlaceholder: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: '#EEF2FF', 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#F1F5F9',
  },
  avatarText: { fontSize: 36, color: '#4F46E5', fontWeight: '800' },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4F46E5',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  editIcon: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  role: { fontSize: 14, color: '#64748B', marginTop: 4, fontWeight: '500' },
  
  section: { marginBottom: 24 },
  sectionLabel: { 
    fontSize: 12, 
    fontWeight: '700', 
    color: '#94A3B8', 
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  infoRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F1F5F9' 
  },
  menuRow: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F1F5F9'
  },
  infoTitleContainer: { flexDirection: 'row', alignItems: 'center' },
  infoEmoji: { fontSize: 18, marginRight: 12 },
  infoLabel: { fontSize: 15, color: '#334155', fontWeight: '600' },
  infoValue: { fontSize: 15, color: '#64748B', fontWeight: '500' },
  arrowIcon: { color: '#94A3B8', fontSize: 18 },
  
  logoutButton: { 
    backgroundColor: '#FFF1F2', 
    padding: 16, 
    borderRadius: 16, 
    alignItems: 'center',
    marginTop: 10,
  },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '700' },
  versionText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 24,
    marginBottom: 40,
  }
});

export default ProfileScreen;
