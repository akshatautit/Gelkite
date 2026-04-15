import React, { useState, useMemo, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { MainStackParamList } from '../../navigation/MainNavigator';

// 🎓 STEP 1: Define the shape of our message object
interface Message {
  id: string;
  text: string;
  isSender: boolean; // true = user, false = AI
  time: string;
}

// 🎓 STEP 2: The "Theme Library". Now including a "responses" pool for each mood!
const MOOD_THEMES = {
  Chill: { 
    color: '#0D9488', bg: '#F0FDFA', avatar: '🧘', 
    greeting: 'Hey there... let\'s take a deep breath. What\'s on your mind?',
    responses: [
      "I hear you. Let's just sit with that for a moment. 🧘",
      "That sounds like a lot. Remember to breathe.",
      "Everything is going to be okay. I'm here to listen.",
      "Slow and steady. Tell me more about that."
    ]
  },
  Energetic: { 
    color: '#D97706', bg: '#FFFBEB', avatar: '🚀', 
    greeting: 'BOOM! Let\'s get moving! What are we crushing today?',
    responses: [
      "HELL YEAH! Let's keep that momentum going! 🚀",
      "I love that energy! What's the next big move?",
      "Nothing can stop us today! Let's GO!",
      "That is exactly what I wanted to hear! You're on fire!"
    ]
  },
  Focused: { 
    color: '#4F46E5', bg: '#EEF2FF', avatar: '🧠', 
    greeting: 'Deep focus mode active. How can I assist with your workflow?',
    responses: [
      "Understood. I've noted that down for your productivity report.",
      "Excellent point. How does that align with your primary goal?",
      "Let's break that down into smaller, manageable tasks.",
      "Focus is the key to mastery. What's the next step?"
    ]
  },
  Playful: { 
    color: '#DB2777', bg: '#FDF2F8', avatar: '🎈', 
    greeting: 'Hiya! Ready for some fun? What\'s the plan? ✨',
    responses: [
      "Ooooh, I like the way you think! Tell me more! ✨",
      "That sounds like a blast! What else?",
      "Haha! You always have the best ideas! 🎈",
      "Let's make it even more exciting! What if we added sparkles?"
    ]
  },
  Random: { 
    color: '#1E293B', bg: '#F8FAFC', avatar: '🤖', 
    greeting: 'Hello! I\'m your AI companion. How can I help?',
    responses: [
      "Interesting... tell me more about that.",
      "I see. How does that make you feel?",
      "I'm processing that. Can you explain further?",
      "That's a new perspective! I'm listening."
    ]
  },
};

const ChatScreen = () => {
  // 🎓 STEP 3: Grab the parameters (mood, agentName) passed from the Dashboard
  const route = useRoute<RouteProp<MainStackParamList, 'Chat'>>();
  const navigation = useNavigation();
  const { agentName, mood } = route.params;
  
  // 🎓 STEP 4: useMemo - This "calculates" the theme once and only re-calculates if the mood changes.
  const theme = useMemo(() => MOOD_THEMES[mood || 'Random'] || MOOD_THEMES.Random, [mood]);
  
  // State to hold the list of messages
  const [messages, setMessages] = useState<Message[]>([]);
  // State to hold what the user is currently typing
  const [inputText, setInputText] = useState('');

  // 🎓 STEP 5: useEffect runs once when the screen starts. 
  useEffect(() => {
    const initialGreeting: Message = {
      id: 'greeting',
      text: theme.greeting,
      isSender: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([initialGreeting]);
  }, [theme]);

  // 🎓 STEP 6: The core Chat Logic
  const sendMessage = () => {
    if (inputText.trim() === '') return;

    // 1. Create the user's message object
    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isSender: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // 2. Add it to the list
    setMessages([newMessage, ...messages]);
    setInputText('');
    
    // 🎓 STEP 7: AI Simulation.
    setTimeout(() => {
        // 🎓 Logic to pick a random response from our pool!
        const responsePool = theme.responses;
        const randomIndex = Math.floor(Math.random() * responsePool.length);
        const randomText = responsePool[randomIndex];

        const response: Message = {
            id: (Date.now() + 1).toString(),
            text: randomText, // Use the random sentence here!
            isSender: false,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        // Update the list again with the bot's reply
        setMessages(prev => [response, ...prev]);
    }, 1000); 
  };


  // 🎓 STEP 8: Render each message bubble
  const renderMessage = ({ item }: { item: Message }) => {
    const isSender = item.isSender;
    return (
      <View style={[
        styles.messageWrapper, 
        isSender ? styles.senderWrapper : styles.receiverWrapper
      ]}>
        {!isSender && (
          <View style={[styles.moodAvatarIcon, { backgroundColor: theme.color }]}>
             <Text style={styles.avatarEmoji}>{theme.avatar}</Text>
          </View>
        )}
        <View style={[
          styles.bubble, 
          // 🏮 Dynamic Color: If it's a sender bubble, use the mood's specific color
          isSender ? [styles.senderBubble, { backgroundColor: theme.color }] : styles.receiverBubble,
          !isSender && styles.receiverBubbleWithAvatar
        ]}>
          <Text style={[styles.messageText, isSender ? styles.senderText : styles.receiverText]}>
            {item.text}
          </Text>
          <Text style={[styles.timeText, isSender ? styles.senderTimeText : styles.receiverTimeText]}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    // 🏮 Dynamic Background: Entire screen background changes per mood
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle="dark-content" />
      
      {/* --- HEADER --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <View style={[styles.headerAvatar, { backgroundColor: theme.color }]}>
             <Text style={{ fontSize: 20 }}>{theme.avatar}</Text>
          </View>
          <View>
            <Text style={styles.headerName}>{agentName || 'AI Bot'}</Text>
            <View style={styles.statusRow}>
              <View style={[styles.onlineDot, { backgroundColor: '#4ADE80' }]} />
              <Text style={styles.statusText}>{mood || 'Friendly'} Mode</Text>
            </View>
          </View>
        </View>
        
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreButtonText}>⋮</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderMessage}
          inverted // 🎓 NEWEST messages at the bottom
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
        
        {/* --- INPUT AREA --- */}
        <View style={styles.inputWrapper}>
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.attachButton}>
              <Text style={[styles.attachButtonText, { color: theme.color }]}>+</Text>
            </TouchableOpacity>
            <TextInput
              style={styles.input}
              placeholder={`Talk to your ${mood || 'AI'} bot...`}
              placeholderTextColor="#999"
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
            <TouchableOpacity 
              style={[
                styles.sendButton, 
                !inputText.trim() && styles.sendButtonDisabled,
                { backgroundColor: theme.color }
              ]} 
              onPress={sendMessage}
              disabled={!inputText.trim()}
            >
              <View style={styles.sendIconWrapper}>
                 <Text style={styles.sendButtonText}>↑</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1, backgroundColor: 'transparent' },
  
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  backButton: {
    padding: 5,
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
    color: '#0F172A',
    fontWeight: '300',
  },
  headerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  moreButton: {
    padding: 5,
  },
  moreButtonText: {
    fontSize: 20,
    color: '#64748B',
  },

  listContainer: { 
    paddingHorizontal: 16, 
    paddingTop: 20,
    paddingBottom: 20,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: 'flex-end',
  },
  senderWrapper: {
    justifyContent: 'flex-end',
  },
  receiverWrapper: {
    justifyContent: 'flex-start',
  },
  moodAvatarIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: { fontSize: 16 },
  bubble: { 
    paddingHorizontal: 16, 
    paddingVertical: 12, 
    borderRadius: 20, 
    maxWidth: '80%',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  senderBubble: { 
    borderBottomRightRadius: 4,
  },
  receiverBubble: { 
    backgroundColor: '#FFFFFF', 
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  receiverBubbleWithAvatar: {
    marginLeft: 0,
  },
  messageText: { 
    fontSize: 16, 
    lineHeight: 22,
    fontWeight: '400',
  },
  senderText: { 
    color: '#FFFFFF' 
  },
  receiverText: { 
    color: '#0F172A' 
  },
  timeText: { 
    fontSize: 10, 
    marginTop: 6,
    alignSelf: 'flex-end' 
  },
  senderTimeText: { 
    color: 'rgba(255, 255, 255, 0.7)' 
  },
  receiverTimeText: { 
    color: '#94A3B8' 
  },

  inputWrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 28,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  attachButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachButtonText: {
    fontSize: 28,
    fontWeight: '300',
  },
  input: { 
    flex: 1, 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    fontSize: 16, 
    color: '#0F172A',
    maxHeight: 120, 
    minHeight: 45 
  },
  sendButton: { 
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  sendIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: { 
    opacity: 0.4 
  },
  sendButtonText: { 
    color: '#FFFFFF', 
    fontSize: 24,
    fontWeight: '800' 
  }
});

export default ChatScreen;


