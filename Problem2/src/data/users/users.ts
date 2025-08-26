export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences: {
    theme: 'light' | 'dark';
    language: 'en' | 'es' | 'fr' | 'de' | 'zh';
    defaultCurrency: string;
    notifications: boolean;
  };
  createdAt: number;
  lastLoginAt: number;
}

export const mockUsers: User[] = [
  {
    id: 'user_001',
    email: 'john.doe@example.com',
    name: 'John Doe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    preferences: {
      theme: 'dark',
      language: 'en',
      defaultCurrency: 'BTC',
      notifications: true
    },
    createdAt: Date.now() - 86400000 * 30, // 30 days ago
    lastLoginAt: Date.now() - 3600000 // 1 hour ago
  },
  {
    id: 'user_002',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane',
    preferences: {
      theme: 'light',
      language: 'en',
      defaultCurrency: 'ETH',
      notifications: false
    },
    createdAt: Date.now() - 86400000 * 15, // 15 days ago
    lastLoginAt: Date.now() - 7200000 // 2 hours ago
  },
  {
    id: 'user_003',
    email: 'carlos.rodriguez@example.com',
    name: 'Carlos Rodriguez',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
    preferences: {
      theme: 'dark',
      language: 'es',
      defaultCurrency: 'USDT',
      notifications: true
    },
    createdAt: Date.now() - 86400000 * 7, // 7 days ago
    lastLoginAt: Date.now() - 1800000 // 30 minutes ago
  }
];

export const getCurrentUser = (): User => {
  // Return first user as current user for demo purposes
  return mockUsers[0];
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const updateUserPreferences = (userId: string, preferences: Partial<User['preferences']>): User | undefined => {
  const user = getUserById(userId);
  if (!user) return undefined;
  
  return {
    ...user,
    preferences: {
      ...user.preferences,
      ...preferences
    }
  };
};