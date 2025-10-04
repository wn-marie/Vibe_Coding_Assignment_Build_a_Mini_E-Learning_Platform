import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import LoginForm from '@/components/LoginForm';
import SignupForm from '@/components/SignupForm';

const Auth = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Mini Academy
          </h1>
          <p className="text-muted-foreground mt-2">
            Your gateway to online learning
          </p>
        </div>

        {/* Auth Form */}
        {isLoginMode ? (
          <LoginForm onToggleMode={() => setIsLoginMode(false)} />
        ) : (
          <SignupForm onToggleMode={() => setIsLoginMode(true)} />
        )}

        {/* Demo Info */}
        <div className="text-center">
          <div className="bg-muted/50 rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">
              <strong>Demo Mode:</strong> Use any email and password to sign in.
              No real authentication required for this prototype.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
