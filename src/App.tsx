import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { CourseView } from './components/CourseView';
import { QuizView } from './components/QuizView';
import { LandingPage } from './components/LandingPage';
import { db } from './lib/database';
import { hashPassword, comparePassword, generateId } from './lib/auth';
import { sendPasswordResetEmail } from './lib/email';

interface User {
  id: string;
  name: string;
  email: string;
  progress: Record<string, number>;
  quizScores: Record<string, number[]>;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authModal, setAuthModal] = useState<'login' | 'signup' | 'forgot' | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'course' | 'quiz'>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedQuiz, setSelectedQuiz] = useState<string>('');

  useEffect(() => {
    const savedUserId = localStorage.getItem('smartstudy-user-id');
    if (savedUserId) {
      const dbUser = db.getUserById(savedUserId);
      if (dbUser) {
        const progress = db.getUserProgress(dbUser.id);
        const quizScores = db.getUserQuizScores(dbUser.id);
        
        setUser({
          id: dbUser.id,
          name: dbUser.name,
          email: dbUser.email,
          progress,
          quizScores
        });
      }
    }
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      const dbUser = db.getUserByEmail(email);
      if (!dbUser || !(await comparePassword(password, dbUser.password_hash))) {
        alert('Invalid email or password');
        return;
      }
      
      const progress = db.getUserProgress(dbUser.id);
      const quizScores = db.getUserQuizScores(dbUser.id);
      
      const user: User = {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        progress,
        quizScores
      };
      
      setUser(user);
      localStorage.setItem('smartstudy-user-id', dbUser.id);
      setAuthModal(null);
    } catch (error) {
      alert('Login failed');
    }
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    try {
      if (db.getUserByEmail(email)) {
        alert('Email already exists');
        return;
      }
      
      const id = generateId();
      const passwordHash = await hashPassword(password);
      
      db.createUser(id, name, email, passwordHash);
      
      const user: User = {
        id,
        name,
        email,
        progress: {},
        quizScores: {}
      };
      
      setUser(user);
      localStorage.setItem('smartstudy-user-id', id);
      setAuthModal(null);
    } catch (error) {
      alert('Signup failed');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('smartstudy-user-id');
    setCurrentView('dashboard');
  };

  const updateUserProgress = (courseId: string, progress: number) => {
    if (!user) return;
    db.updateProgress(user.id, courseId, progress);
    const updatedUser = {
      ...user,
      progress: { ...user.progress, [courseId]: progress }
    };
    setUser(updatedUser);
  };

  const updateQuizScore = (quizId: string, score: number) => {
    if (!user) return;
    db.addQuizScore(user.id, quizId, score);
    const updatedUser = {
      ...user,
      quizScores: {
        ...user.quizScores,
        [quizId]: [...(user.quizScores[quizId] || []), score]
      }
    };
    setUser(updatedUser);
  };

  const handleForgotPassword = async (email: string) => {
    try {
      const dbUser = db.getUserByEmail(email);
      if (!dbUser) {
        alert('Email not found');
        return;
      }
      
      const resetToken = db.createResetToken(dbUser.id);
      const emailSent = await sendPasswordResetEmail(email, resetToken);
      
      if (emailSent) {
        alert('Password reset instructions sent to your email!');
        setAuthModal(null);
      } else {
        alert('Failed to send email. Please try again.');
      }
    } catch (error) {
      alert('Password reset failed');
    }
  };

  const openCourse = (courseId: string) => {
    setSelectedCourse(courseId);
    setCurrentView('course');
  };

  const openQuiz = (quizId: string) => {
    setSelectedQuiz(quizId);
    setCurrentView('quiz');
  };

  if (!user) {
    return (
      <>
        <LandingPage onShowAuth={setAuthModal} />
        {authModal && (
          <AuthModal
            type={authModal}
            onClose={() => setAuthModal(null)}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onForgotPassword={handleForgotPassword}
            onShowForgot={() => setAuthModal('forgot')}
            onShowLogin={() => setAuthModal('login')}
            onShowSignup={() => setAuthModal('signup')}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        onLogout={handleLogout}
        onNavigate={setCurrentView}
        currentView={currentView}
      />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'dashboard' && (
          <Dashboard 
            user={user}
            onOpenCourse={openCourse}
            onOpenQuiz={openQuiz}
          />
        )}
        
        {currentView === 'course' && (
          <CourseView
            courseId={selectedCourse}
            user={user}
            onUpdateProgress={updateUserProgress}
            onBack={() => setCurrentView('dashboard')}
          />
        )}
        
        {currentView === 'quiz' && (
          <QuizView
            quizId={selectedQuiz}
            user={user}
            onUpdateScore={updateQuizScore}
            onBack={() => setCurrentView('dashboard')}
          />
        )}
      </main>
    </div>
  );
}

export default App;