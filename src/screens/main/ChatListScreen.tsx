import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  TextInput,
  StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MainStackParamList } from '../../navigation/MainNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<MainStackParamList, 'Tabs'>;

const MOCK_CHATS = [
  { id: '1', name: 'John Doe', lastMessage: 'Can you help me with my account?', time: '10:45 AM', unread: 2, status: 'online' },
  { id: '2', name: 'Sarah Smith', lastMessage: 'Thank you for your assistance!', time: '09:30 AM', unread: 0, status: 'offline' },
  { id: '3', name: 'Michael Brown', lastMessage: 'I forgot my password.', time: 'Yesterday', unread: 1, status: 'away' },
  { id: '4', name: 'Jessica Davis', lastMessage: 'Is this available in my region?', time: 'Yesterday', unread: 0, status: 'offline' },
];

const ChatListScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [search, setSearch] = useState('');

  const renderItem = ({ item }: { item: typeof MOCK_CHATS[0] }) => {
    // Determine avatar background color based on name
    const colors = ['#FEE2E2', '#FEF3C7', '#D1FAE5', '#DBEAFE', '#E0E7FF'];
    const colorIndex = item.name.length % colors.length;
    const avatarBg = colors[colorIndex];
    const textColor = ['#B91C1C', '#92400E', '#065F46', '#1E40AF', '#3730A3'][colorIndex];

    return (
      <TouchableOpacity 
        style={styles.chatItem} 
        activeOpacity={0.7}
        onPress={() => navigation.navigate('Chat', { chatId: item.id, agentName: item.name })}
      >
        <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
          <Text style={[styles.avatarText, { color: textColor }]}>{item.name.charAt(0)}</Text>
          {item.status === 'online' && <View style={styles.onlineBadge} />}
        </View>
        
        <View style={styles.chatDetails}>
          <View style={styles.chatHeader}>
            <Text style={styles.chatName} numberOfLines={1}>{item.name}</Text>
            <Text style={[styles.chatTime, item.unread > 0 && styles.unreadTime]}>{item.time}</Text>
          </View>
          <View style={styles.chatFooter}>
            <Text style={[styles.lastMessage, item.unread > 0 && styles.unreadLastMessage]} numberOfLines={1}>
              {item.lastMessage}
            </Text>
            {item.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput 
            style={styles.searchInput}
            placeholder="Search conversations..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <FlatList
        data={MOCK_CHATS.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
  },
  editButton: {
    padding: 5,
  },
  editButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '600',
  },
  searchContainer: { 
    paddingHorizontal: 20, 
    paddingBottom: 15,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: { 
    flex: 1,
    paddingVertical: 12, 
    fontSize: 16,
    color: '#0F172A',
  },
  listContainer: { paddingBottom: 100 },
  chatItem: { 
    flexDirection: 'row', 
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center' 
  },
  avatar: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 15,
    position: 'relative',
  },
  avatarText: { fontSize: 22, fontWeight: '700' },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  chatDetails: { flex: 1, borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 12 },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  chatName: { fontSize: 17, fontWeight: '700', color: '#1E293B' },
  chatTime: { fontSize: 13, color: '#94A3B8' },
  unreadTime: { color: '#4F46E5', fontWeight: '700' },
  chatFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMessage: { fontSize: 15, color: '#64748B', flex: 1, marginRight: 10 },
  unreadLastMessage: { color: '#1E293B', fontWeight: '500' },
  unreadBadge: { 
    backgroundColor: '#4F46E5', 
    borderRadius: 10, 
    minWidth: 20, 
    height: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 6 
  },
  unreadText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '300',
  }
});

export default ChatListScreen;
