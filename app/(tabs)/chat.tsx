import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';

import { useTheme } from '../context/ThemeContext';
import { useAI } from '../context/AIContext';
import { useLocation } from '../context/LocationContext';

const { width } = Dimensions.get('window');

export default function ChatScreen() {
  const { colors } = useTheme();
  const { messages, isProcessing, sendMessage, crewMembers, activeCrewMember, setActiveCrewMember } = useAI();
  const { currentLocation } = useLocation();
  
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const handleSend = async () => {
    if (inputText.trim()) {
      const location = currentLocation ? {
        lat: currentLocation.coords.latitude,
        lng: currentLocation.coords.longitude
      } : undefined;
      
      await sendMessage(inputText.trim(), location);
      setInputText('');
    }
  };

  const CrewSelector = () => (
    <View style={styles.crewSelector}>
      <Text style={[styles.crewSelectorTitle, { color: colors.text }]}>Choose your crew member:</Text>
      <FlatList
        horizontal
        data={crewMembers}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setActiveCrewMember(item.id)}
            style={[
              styles.crewMemberButton,
              {
                backgroundColor: activeCrewMember === item.id ? colors.pirateRed : colors.surface,
                borderColor: item.color,
              }
            ]}
          >
            <Text style={styles.crewMemberAvatar}>{item.avatar}</Text>
            <Text style={[
              styles.crewMemberName,
              { color: activeCrewMember === item.id ? 'white' : colors.text }
            ]}>
              {item.name.split(' ')[0]}
            </Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );

  const MessageBubble = ({ message }: { message: any }) => {
    const isUser = message.sender === 'user';
    const crewMember = message.crewMember ? crewMembers.find(c => c.id === message.crewMember) : null;

    return (
      <Animatable.View
        animation="fadeInUp"
        duration={300}
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.crewMessageContainer
        ]}
      >
        {!isUser && crewMember && (
          <View style={styles.crewInfo}>
            <Text style={styles.crewAvatar}>{crewMember.avatar}</Text>
            <Text style={[styles.crewMemberLabel, { color: crewMember.color }]}>
              {crewMember.name.split(' ')[0]}
            </Text>
          </View>
        )}
        
        <View style={[
          styles.messageBubble,
          {
            backgroundColor: isUser ? colors.pirateRed : colors.surface,
            borderColor: !isUser && crewMember ? crewMember.color : 'transparent',
            borderWidth: !isUser ? 2 : 0,
          }
        ]}>
          <Text style={[
            styles.messageText,
            { color: isUser ? 'white' : colors.text }
          ]}>
            {message.content}
          </Text>
          
          {message.source && message.source.length > 0 && (
            <View style={styles.sourceContainer}>
              {message.source.map((source: any, index: number) => (
                <View key={index} style={styles.sourceItem}>
                  <Ionicons name="link" size={12} color={colors.textSecondary} />
                  <Text style={[styles.sourceText, { color: colors.textSecondary }]}>
                    {source.name}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <Text style={[styles.messageTime, { color: colors.textSecondary }]}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </Animatable.View>
    );
  };

  const QuickActions = () => {
    const quickQuestions = [
      { text: "Find good restaurants nearby", icon: "restaurant" },
      { text: "Best route to Gateway of India", icon: "map" },
      { text: "What's happening in Mumbai today?", icon: "calendar" },
      { text: "Safe areas to visit at night", icon: "shield-checkmark" },
    ];

    return (
      <View style={styles.quickActions}>
        <Text style={[styles.quickActionsTitle, { color: colors.textSecondary }]}>
          Quick suggestions:
        </Text>
        {quickQuestions.map((question, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.quickActionButton, { backgroundColor: colors.surface }]}
            onPress={() => setInputText(question.text)}
          >
            <Ionicons name={question.icon as any} size={16} color={colors.pirateRed} />
            <Text style={[styles.quickActionText, { color: colors.text }]}>
              {question.text}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Crew Selector */}
        <CrewSelector />

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={({ item }) => <MessageBubble message={item} />}
          keyExtractor={(item) => item.id}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                🏴‍☠️ Welcome to the Transponder Snail!
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
                Your Straw Hat crew is ready to help you navigate Mumbai.
                Ask anything about places, routes, food, or city insights!
              </Text>
              <QuickActions />
            </View>
          )}
        />

        {/* Loading indicator */}
        {isProcessing && (
          <View style={[styles.loadingContainer, { backgroundColor: colors.surface }]}>
            <Animatable.Text
              animation="pulse"
              iterationCount="infinite"
              style={[styles.loadingText, { color: colors.textSecondary }]}
            >
              🤔 Crew is thinking...
            </Animatable.Text>
          </View>
        )}

        {/* Input */}
        <View style={[styles.inputContainer, { backgroundColor: colors.surface }]}>
          <TextInput
            style={[styles.textInput, { color: colors.text }]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask your crew anything..."
            placeholderTextColor={colors.textSecondary}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={!inputText.trim() || isProcessing}
            style={[
              styles.sendButton,
              {
                backgroundColor: inputText.trim() && !isProcessing ? colors.pirateRed : colors.textSecondary,
              }
            ]}
          >
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardContainer: {
    flex: 1,
  },
  crewSelector: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  crewSelectorTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  crewMemberButton: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 12,
    marginRight: 12,
    minWidth: 60,
    borderWidth: 1,
  },
  crewMemberAvatar: {
    fontSize: 20,
    marginBottom: 4,
  },
  crewMemberName: {
    fontSize: 10,
    fontWeight: '600',
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 80,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  crewMessageContainer: {
    alignItems: 'flex-start',
  },
  crewInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    marginLeft: 8,
  },
  crewAvatar: {
    fontSize: 16,
    marginRight: 6,
  },
  crewMemberLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  messageBubble: {
    maxWidth: width * 0.75,
    padding: 12,
    borderRadius: 16,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  sourceContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  sourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  sourceText: {
    fontSize: 10,
    marginLeft: 4,
  },
  messageTime: {
    fontSize: 10,
    marginTop: 4,
    marginHorizontal: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  quickActions: {
    width: '100%',
  },
  quickActionsTitle: {
    fontSize: 12,
    marginBottom: 8,
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    marginLeft: 8,
    flex: 1,
  },
  loadingContainer: {
    padding: 16,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});