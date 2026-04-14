import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { MainStackParamList } from '../../navigation/MainNavigator';

type ChatRouteProp = RouteProp<MainStackParamList, 'Chat'>;

interface Message {
  id: string;
  text: string;
  isSender: boolean;
  time: string;
}

const INITIAL_MESSAGES: Message[] = [
  { id: '1', text: 'Hello, how can I help you today?', isSender: true, time: '10:40 AM' },
  { id: '2', text: 'I am having trouble with my account.', isSender: false, time: '10:42 AM' },
  { id: '3', text: 'Can you help me with my account?', isSender: false, time: '10:45 AM' },
];

const ChatScreen = () => {
  const route = useRoute<ChatRouteProp>();
  const [messages, setMessages] = useState<Message[]>([...INITIAL_MESSAGES].reverse());
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isSender: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([newMessage, ...messages]);
    setInputText('');
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isSender = item.isSender;
    return (
      <View style={[styles.bubbleContainer, isSender ? styles.senderContainer : styles.receiverContainer]}>
        <View style={[styles.bubble, isSender ? styles.senderBubble : styles.receiverBubble]}>
          <Text style={[styles.messageText, isSender ? styles.senderText : styles.receiverText]}>{item.text}</Text>
          <Text style={[styles.timeText, isSender ? styles.senderTimeText : styles.receiverTimeText]}>{item.time}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderMessage}
          inverted
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity 
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]} 
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E5DDD5' }, // WhatsApp-like background
  listContainer: { paddingHorizontal: 15, paddingBottom: 10 },
  bubbleContainer: { marginVertical: 4, maxWidth: '80%' },
  senderContainer: { alignSelf: 'flex-end' },
  receiverContainer: { alignSelf: 'flex-start' },
  bubble: { padding: 10, borderRadius: 12, minWidth: 80 },
  senderBubble: { backgroundColor: '#DCF8C6', borderBottomRightRadius: 0 },
  receiverBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 0 },
  messageText: { fontSize: 16, marginBottom: 5 },
  senderText: { color: '#333' },
  receiverText: { color: '#333' },
  timeText: { fontSize: 11, alignSelf: 'flex-end' },
  senderTimeText: { color: '#888' },
  receiverTimeText: { color: '#888' },
  inputContainer: { flexDirection: 'row', padding: 10, backgroundColor: '#f0f0f0', alignItems: 'flex-end' },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 15, paddingTop: 10, paddingBottom: 10, fontSize: 16, maxHeight: 100, minHeight: 40 },
  sendButton: { marginLeft: 10, backgroundColor: '#007AFF', borderRadius: 20, width: 60, height: 40, justifyContent: 'center', alignItems: 'center' },
  sendButtonDisabled: { backgroundColor: '#A0C8FF' },
  sendButtonText: { color: '#fff', fontWeight: 'bold' }
});

export default ChatScreen;
