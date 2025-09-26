import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// AI Crew Member Types based on One Piece characters
interface CrewMember {
  id: string;
  name: string;
  role: string;
  personality: string;
  specialty: string[];
  avatar: string;
  color: string;
}

interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'crew';
  crewMember?: string;
  timestamp: Date;
  attachments?: MessageAttachment[];
  source?: MessageSource[];
}

interface MessageAttachment {
  type: 'location' | 'route' | 'place' | 'image';
  data: any;
}

interface MessageSource {
  type: 'api' | 'database' | 'social' | 'news';
  name: string;
  url?: string;
  confidence: number;
}

interface AIGoal {
  id: string;
  description: string;
  status: 'active' | 'completed' | 'paused';
  priority: number;
  assignedCrew: string[];
  subtasks: AISubtask[];
  createdAt: Date;
  updatedAt: Date;
}

interface AISubtask {
  id: string;
  description: string;
  assignedTo: string;
  status: 'pending' | 'in-progress' | 'completed';
  result?: any;
}

interface AIContextType {
  // Crew Management
  crewMembers: CrewMember[];
  activeCrewMember: string;
  setActiveCrewMember: (memberId: string) => void;
  
  // Chat & Conversation
  messages: ChatMessage[];
  isProcessing: boolean;
  sendMessage: (content: string, location?: { lat: number; lng: number }) => Promise<void>;
  clearChat: () => void;
  
  // Autonomous Goal Management
  activeGoals: AIGoal[];
  createGoal: (description: string, userLocation?: any, preferences?: any) => Promise<void>;
  updateGoal: (goalId: string, updates: Partial<AIGoal>) => Promise<void>;
  
  // Real-time Data Monitoring
  isMonitoring: boolean;
  startMonitoring: () => void;
  stopMonitoring: () => void;
  
  // RAG & Knowledge
  searchKnowledge: (query: string, sources?: string[]) => Promise<any>;
  updateKnowledge: (data: any, source: string) => Promise<void>;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};

// Straw Hat Crew Configuration
const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'luffy',
    name: 'Monkey D. Luffy',
    role: 'Captain & Goal Manager',
    personality: 'Adventurous, optimistic, food-loving leader who breaks down complex goals into exciting quests',
    specialty: ['goal-decomposition', 'adventure-planning', 'team-coordination'],
    avatar: '🏴‍☠️',
    color: '#D70000'
  },
  {
    id: 'nami',
    name: 'Nami',
    role: 'Navigator & Route Optimizer',
    personality: 'Expert navigator who balances efficiency with discovery of treasure (interesting spots)',
    specialty: ['navigation', 'route-optimization', 'weather-analysis', 'traffic-monitoring'],
    avatar: '🧭',
    color: '#FF8C00'
  },
  {
    id: 'sanji',
    name: 'Sanji',
    role: 'Chef & Culinary Expert',
    personality: 'Passionate about quality food experiences, filters by cuisine and ambiance',
    specialty: ['restaurant-recommendations', 'food-discovery', 'culinary-experiences'],
    avatar: '👨‍🍳',
    color: '#FFD700'
  },
  {
    id: 'robin',
    name: 'Nico Robin',
    role: 'Archaeologist & Knowledge Keeper',
    personality: 'Provides deep historical context and cultural insights about locations',
    specialty: ['historical-knowledge', 'cultural-information', 'landmark-stories'],
    avatar: '📚',
    color: '#800080'
  },
  {
    id: 'zoro',
    name: 'Roronoa Zoro',
    role: 'Security & Safety Expert',
    personality: 'Focuses on safety alerts and security, has poor directional sense but great instincts',
    specialty: ['safety-monitoring', 'security-alerts', 'crowd-analysis'],
    avatar: '⚔️',
    color: '#228B22'
  },
  {
    id: 'franky',
    name: 'Franky',
    role: 'Transport & Infrastructure Expert',
    personality: 'Master of all things mechanical, provides detailed transport information',
    specialty: ['public-transport', 'infrastructure', 'mechanical-systems'],
    avatar: '🚇',
    color: '#4682B4'
  },
  {
    id: 'chopper',
    name: 'Tony Tony Chopper',
    role: 'Health & Wellness Guide',
    personality: 'Caring doctor who provides health tips and wellness recommendations',
    specialty: ['health-tips', 'wellness-advice', 'medical-facilities'],
    avatar: '🏥',
    color: '#FF69B4'
  }
];

const AI_STORAGE_KEY = '@citypulse/ai_data';
const GOALS_STORAGE_KEY = '@citypulse/active_goals';

export const AIProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activeGoals, setActiveGoals] = useState<AIGoal[]>([]);
  const [activeCrewMember, setActiveCrewMember] = useState('luffy');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMonitoring, setIsMonitoring] = useState(false);

  useEffect(() => {
    loadAIData();
  }, []);

  const loadAIData = async () => {
    try {
      const savedMessages = await AsyncStorage.getItem(AI_STORAGE_KEY);
      const savedGoals = await AsyncStorage.getItem(GOALS_STORAGE_KEY);
      
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      }
      
      if (savedGoals) {
        setActiveGoals(JSON.parse(savedGoals));
      }
    } catch (error) {
      console.error('Error loading AI data:', error);
    }
  };

  const saveMessages = async (newMessages: ChatMessage[]) => {
    try {
      await AsyncStorage.setItem(AI_STORAGE_KEY, JSON.stringify(newMessages));
    } catch (error) {
      console.error('Error saving messages:', error);
    }
  };

  const saveGoals = async (goals: AIGoal[]) => {
    try {
      await AsyncStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goals));
    } catch (error) {
      console.error('Error saving goals:', error);
    }
  };

  // Simulate AI processing with crew coordination
  const processUserMessage = async (content: string, location?: { lat: number; lng: number }): Promise<ChatMessage[]> => {
    // This is where the real AI processing would happen
    // For now, we'll simulate the crew working together
    
    const responses: ChatMessage[] = [];
    
    // Luffy (Captain) analyzes the request and delegates
    if (content.toLowerCase().includes('find') || content.toLowerCase().includes('want') || content.toLowerCase().includes('need')) {
      const luffyResponse: ChatMessage = {
        id: Date.now().toString(),
        content: `Alright crew! Our navigator wants to ${content}. Let me get the right crew members on this adventure! 🏴‍☠️`,
        sender: 'crew',
        crewMember: 'luffy',
        timestamp: new Date(),
        source: [{ type: 'api', name: 'Goal Decomposition Engine', confidence: 0.95 }]
      };
      responses.push(luffyResponse);

      // Simulate crew members responding based on content
      if (content.toLowerCase().includes('food') || content.toLowerCase().includes('restaurant') || content.toLowerCase().includes('eat')) {
        const sanjiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content: `Ah, a fellow food enthusiast! Let me find you the most exquisite culinary experiences nearby. I'll check for quality restaurants, hidden gems, and the freshest ingredients! 👨‍🍳`,
          sender: 'crew',
          crewMember: 'sanji',
          timestamp: new Date(),
          source: [
            { type: 'api', name: 'Zomato API', confidence: 0.88 },
            { type: 'social', name: 'Local Food Blogs', confidence: 0.82 }
          ]
        };
        responses.push(sanjiResponse);
      }

      if (content.toLowerCase().includes('route') || content.toLowerCase().includes('navigate') || content.toLowerCase().includes('direction')) {
        const namiResponse: ChatMessage = {
          id: (Date.now() + 2).toString(),
          content: `Leave the navigation to me! I'm analyzing the best routes considering current traffic, weather, and some interesting treasures along the way. 🧭`,
          sender: 'crew',
          crewMember: 'nami',
          timestamp: new Date(),
          source: [
            { type: 'api', name: 'Traffic Monitoring', confidence: 0.92 },
            { type: 'api', name: 'Weather Service', confidence: 0.89 }
          ]
        };
        responses.push(namiResponse);
      }
    }

    return responses;
  };

  const sendMessage = async (content: string, location?: { lat: number; lng: number }) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsProcessing(true);

    try {
      // Process the message through AI crew
      const aiResponses = await processUserMessage(content, location);
      
      const updatedMessages = [...newMessages, ...aiResponses];
      setMessages(updatedMessages);
      await saveMessages(updatedMessages);
      
      // Create autonomous goals based on the conversation
      await createGoal(content, location);
      
    } catch (error) {
      console.error('Error processing message:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const createGoal = async (description: string, userLocation?: any, preferences?: any) => {
    const goal: AIGoal = {
      id: Date.now().toString(),
      description,
      status: 'active',
      priority: 1,
      assignedCrew: ['luffy'], // Captain always coordinates
      subtasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Automatically assign crew members based on goal content
    if (description.toLowerCase().includes('food') || description.toLowerCase().includes('restaurant')) {
      goal.assignedCrew.push('sanji');
    }
    if (description.toLowerCase().includes('route') || description.toLowerCase().includes('navigate')) {
      goal.assignedCrew.push('nami');
    }
    if (description.toLowerCase().includes('history') || description.toLowerCase().includes('culture')) {
      goal.assignedCrew.push('robin');
    }
    if (description.toLowerCase().includes('safe') || description.toLowerCase().includes('security')) {
      goal.assignedCrew.push('zoro');
    }

    const updatedGoals = [...activeGoals, goal];
    setActiveGoals(updatedGoals);
    await saveGoals(updatedGoals);
  };

  const updateGoal = async (goalId: string, updates: Partial<AIGoal>) => {
    const updatedGoals = activeGoals.map(goal =>
      goal.id === goalId ? { ...goal, ...updates, updatedAt: new Date() } : goal
    );
    setActiveGoals(updatedGoals);
    await saveGoals(updatedGoals);
  };

  const clearChat = async () => {
    setMessages([]);
    await AsyncStorage.removeItem(AI_STORAGE_KEY);
  };

  const startMonitoring = () => {
    setIsMonitoring(true);
    // In real app, start background location monitoring and data fetching
    console.log('Started autonomous monitoring for real-time city data');
  };

  const stopMonitoring = () => {
    setIsMonitoring(false);
    console.log('Stopped autonomous monitoring');
  };

  const searchKnowledge = async (query: string, sources?: string[]) => {
    // Simulate RAG search - in real app, this would query vector database
    return {
      results: [],
      sources: sources || ['mumbai_knowledge_base', 'real_time_feeds'],
      confidence: 0.85
    };
  };

  const updateKnowledge = async (data: any, source: string) => {
    // Update knowledge base with new information
    console.log(`Updating knowledge from ${source}:`, data);
  };

  return (
    <AIContext.Provider
      value={{
        crewMembers: CREW_MEMBERS,
        activeCrewMember,
        setActiveCrewMember,
        messages,
        isProcessing,
        sendMessage,
        clearChat,
        activeGoals,
        createGoal,
        updateGoal,
        isMonitoring,
        startMonitoring,
        stopMonitoring,
        searchKnowledge,
        updateKnowledge,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};