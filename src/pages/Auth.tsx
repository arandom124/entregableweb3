import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { GraduationCap, Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRecoveryMode, setIsRecoveryMode] = useState(false);
  const { login, requestPasswordReset, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRecoveryMode) {
      requestPasswordReset(email);
      setIsRecoveryMode(false);
      setEmail('');
    } else {
      login(email, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <Card className="w-full max-w-md p-8 relative z-10 shadow-2xl border-2">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent mb-4 shadow-xl">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-2">
            Sistema de Gestión FUP
          </h1>
          <p className="text-muted-foreground">
            {isRecoveryMode ? 'Recuperar contraseña' : 'Inicia sesión para continuar'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              Correo electrónico
            </label>
            <Input
              type="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-background border-2 focus:border-primary transition-colors"
            />
          </div>

          {!isRecoveryMode && (
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                Contraseña
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-background border-2 focus:border-primary transition-colors"
              />
            </div>
          )}

          <Button type="submit" className="w-full btn-gradient group shadow-xl">
            {isRecoveryMode ? 'Enviar enlace' : 'Iniciar sesión'}
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsRecoveryMode(!isRecoveryMode)}
            className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            {isRecoveryMode ? 'Volver al inicio de sesión' : '¿Olvidó su contraseña?'}
          </button>
        </div>

        <div className="mt-8 p-4 rounded-lg bg-muted border-2 border-border">
          <p className="text-xs text-muted-foreground mb-2 font-semibold">admin de prueba:</p>
          <p className="text-xs font-mono text-foreground">admin@admin.com / admin123</p>
        </div>

        {/* <div className="mt-8 p-4 rounded-lg bg-muted border-2 border-border">
          <p className="text-xs text-muted-foreground mb-2 font-semibold">Usuario Demo:</p>
          <p className="text-xs font-mono text-foreground">user@user.com / user123</p>
        </div> */}
      </Card>
    </div>
  );
};

export default Auth;
