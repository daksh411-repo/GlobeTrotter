import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await login({ email, password });
      } else {
        await register({ email, password, full_name: fullName });
      }
      navigate('/dashboard'); // We will create this
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen flex flex-col items-center justify-center p-md">
      <Link to="/" className="absolute top-4 left-4 flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Home
      </Link>
      
      <div className="w-full max-w-[448px] bg-surface-container-lowest rounded-xl shadow-[0_16px_32px_rgba(11,28,48,0.12)] overflow-hidden">
        <div className="p-lg">
          <h1 className="font-headline-md text-headline-md text-center text-primary mb-lg">
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </h1>
          
          {error && (
            <div className="bg-error-container text-on-error-container p-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {!isLogin && (
              <div>
                <label className="block font-label-caps text-label-caps text-on-surface mb-xs">Full Name</label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
                  required={!isLogin}
                />
              </div>
            )}
            
            <div>
              <label className="block font-label-caps text-label-caps text-on-surface mb-xs">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
                required 
              />
            </div>
            
            <div>
              <label className="block font-label-caps text-label-caps text-on-surface mb-xs">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
                required 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="mt-2 w-full py-3 bg-secondary text-on-secondary rounded-lg font-semibold hover:bg-secondary-container transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-on-surface-variant">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-secondary font-semibold hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
