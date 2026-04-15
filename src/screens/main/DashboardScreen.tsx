import React, { useContext } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  StatusBar,
  Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthContext } from '../../context/AuthContext';
import { MainStackParamList } from '../../navigation/MainNavigator';

// 🎓 STEP 1: Calculate dynamic widths for the grid
const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 60) / 2;

// 🎓 STEP 2: The Mood Data. Each object define's a button's look and destination.
const MOODS = [
  { id: '1', title: 'Chill', emoji: '🧘', description: 'Relaxed & Calm', color: '#0D9488', bg: '#F0FDFA' },
  { id: '2', title: 'Energetic', emoji: '🚀', description: 'Let\'s Crush It!', color: '#D97706', bg: '#FFFBEB' },
  { id: '3', title: 'Focused', emoji: '🧠', description: 'Deep Work Mode', color: '#4F46E5', bg: '#EEF2FF' },
  { id: '4', title: 'Playful', emoji: '🎈', description: 'Just for Fun', color: '#DB2777', bg: '#FDF2F8' },
];

const DashboardScreen = () => {
  // Grab user data and signOut function from our global AuthContext
  const { signOut, user } = useContext(AuthContext);
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();

  // 🎓 STEP 3: Handle navigation to the Chat screen
  const handleMoodSelect = (mood: any) => {
    // We "push" the mood and a formatted agent name to the Chat screen as Params
    navigation.navigate('Chat', { 
      mood: mood.title as any,
      agentName: `${mood.title} Bot`
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- WELCOME HEADER --- */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>How are you feeling,</Text>
            {/* Display the user name from AuthContext */}
            <Text style={styles.name}>{user?.name || 'Explorer'}</Text>
          </View>
          <TouchableOpacity style={styles.profilePlaceholder} onPress={signOut}>
            <Text style={styles.profileInitial}>
               {(user?.name || 'EX').substring(0, 2).toUpperCase()}
            </Text>
          </TouchableOpacity>
        </View>

        {/* --- HERO BANNER --- */}
        <View style={styles.heroCard}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroTitle}>Mood-Based AI</Text>
            <Text style={styles.heroSubtitle}>Choose your vibe to speak with a personalized assistant.</Text>
          </View>
          <View style={styles.heroIconContainer}>
            <Text style={styles.heroIcon}>✨</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select Your Vibe</Text>

        {/* --- THE MOOD GRID --- */}
        <View style={styles.grid}>
          {/* Loop through our MOODS array and create a button for each */}
          {MOODS.map((mood) => (
            <TouchableOpacity 
              key={mood.id} 
              style={[styles.moodCard, { backgroundColor: mood.bg }]}
              onPress={() => handleMoodSelect(mood)}
              activeOpacity={0.7}
            >
              {/* Emoji Icon Container */}
              <View style={[styles.emojiContainer, { backgroundColor: '#FFFFFF' }]}>
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              </View>
              
              {/* Title & Description */}
              <Text style={[styles.moodTitle, { color: mood.color }]}>{mood.title}</Text>
              <Text style={styles.moodDescription}>{mood.description}</Text>
              
              {/* Decorative Arrow */}
              <View style={[styles.arrowContainer, { backgroundColor: mood.color }]}>
                <Text style={styles.arrowText}>→</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- SIGN OUT --- */}
        <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { padding: 25 },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  greeting: { fontSize: 16, color: '#64748B', fontWeight: '500' },
  name: { fontSize: 28, fontWeight: '800', color: '#0F172A', marginTop: 2 },
  profilePlaceholder: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#E0E7FF',
    elevation: 4,
  },
  profileInitial: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 18 },

  heroCard: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    elevation: 8,
  },
  heroTextContainer: { flex: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginBottom: 4 },
  heroSubtitle: { color: '#94A3B8', fontSize: 13, lineHeight: 18 },
  heroIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  heroIcon: { fontSize: 24 },

  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#1E293B', marginBottom: 20 },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodCard: {
    width: COLUMN_WIDTH,
    borderRadius: 24,
    padding: 16,
    marginBottom: 20,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  emojiContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
  },
  moodEmoji: { fontSize: 24 },
  moodTitle: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
  moodDescription: { fontSize: 12, color: '#64748B', lineHeight: 16, paddingRight: 10 },
  
  arrowContainer: {
    position: 'absolute',
    bottom: -10,
    right: -10,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 6,
    paddingRight: 6,
  },
  arrowText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },

  logoutButton: {
    marginTop: 40,
    marginBottom: 20,
    alignItems: 'center',
    padding: 15,
    borderRadius: 16,
    backgroundColor: '#F8F9FA',
  },
  logoutText: { color: '#64748B', fontWeight: '600', fontSize: 14 }
});

export default DashboardScreen;


