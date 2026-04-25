import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const historyKey = (userId) => `ideaforge_history_${userId}`;
const usersKey = 'ideaforge_registered_users';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('ideaforge_active_user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCurrentUser(user);
      loadHistory(user.id);
    }
    setIsLoading(false);
  }, []);

  const loadHistory = (userId) => {
    try {
      const raw = localStorage.getItem(historyKey(userId));
      setHistory(raw ? JSON.parse(raw) : []);
    } catch {
      setHistory([]);
    }
  };

  const persistHistory = (userId, updated) => {
    setHistory(updated);
    localStorage.setItem(historyKey(userId), JSON.stringify(updated));
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem(usersKey) || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      const exists = users.find(u => u.email === email);
      if (exists) throw new Error('AUTH_INVALID_PASSWORD');
      throw new Error('AUTH_USER_NOT_FOUND');
    }

    localStorage.setItem('ideaforge_active_user', JSON.stringify(user));
    setCurrentUser(user);
    loadHistory(user.id);
    return user;
  };

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem(usersKey) || '[]');
    
    if (users.find(u => u.email === userData.email)) {
      throw new Error('AUTH_USER_EXISTS');
    }

    const newUser = {
      ...userData,
      id: `user_${Date.now()}`,
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem(usersKey, JSON.stringify(updatedUsers));
    
    localStorage.setItem('ideaforge_active_user', JSON.stringify(newUser));
    setCurrentUser(newUser);
    setHistory([]);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('ideaforge_active_user');
    setCurrentUser(null);
    setHistory([]);
  };

  const saveToHistory = (projectIdea, dashboardData) => {
    if (!currentUser) return null;
    const newProject = {
      id: Date.now().toString(),
      idea: projectIdea,
      data: dashboardData,
      date: new Date().toISOString(),
      chatLog: [],
      refinements: [],
    };
    const updated = [newProject, ...history];
    persistHistory(currentUser.id, updated);
    return newProject.id;
  };

  const updateProject = (projectId, patch) => {
    if (!currentUser) return;
    const updated = history.map(p =>
      p.id === projectId ? { ...p, ...patch } : p
    );
    persistHistory(currentUser.id, updated);
  };

  const updateProjectChat = (projectId, newMessage) => {
    if (!currentUser) return;
    const project = history.find(p => p.id === projectId);
    if (!project) return;
    updateProject(projectId, { chatLog: [...(project.chatLog || []), newMessage] });
  };

  const value = {
    currentUser,
    history,
    login,
    signup,
    logout,
    saveToHistory,
    updateProject,
    updateProjectChat,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};
