import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { clearError, login } from './authSlice';

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useAppSelector(
    (state) => state.auth,
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    let hasError = false;
    if (!email.trim()) {
      setEmailError('Email is required.');
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      hasError = true;
    } else {
      setEmailError(null);
    }

    if (!password.trim()) {
      setPasswordError('Password is required.');
      hasError = true;
    } else {
      setPasswordError(null);
    }

    if (hasError) return;

    dispatch(clearError());
    dispatch(
      login({
        email,
        password,
        remember: rememberMe,
      }),
    );
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        background:
          'radial-gradient(circle at 10% 20%, rgba(25,118,210,0.18), transparent 30%), radial-gradient(circle at 80% 0%, rgba(156,39,176,0.16), transparent 28%), linear-gradient(135deg, rgba(25,118,210,0.08), rgba(156,39,176,0.08))',
      }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          p: 6,
        }}
      >
        <Stack spacing={3} maxWidth={420}>
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              width: 56,
              height: 56,
              fontWeight: 700,
            }}
          >
            UD
          </Avatar>
          <Stack spacing={1}>
            <Typography variant="h4" fontWeight={700}>
              Welcome to User Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage your dashboard securely. Sign in to access your workspace
              and continue where you left off.
            </Typography>
          </Stack>
          <Divider flexItem />
          <Stack spacing={1}>
            <Typography variant="subtitle1" fontWeight={600}>
              Demo credentials
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Email: <strong>q@quantum.io</strong>
              <br />
              Password: <strong>qTask123#</strong>
            </Typography>
          </Stack>
        </Stack>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, md: 6 },
        }}
      >
        <Card
          elevation={4}
          sx={{
            width: '100%',
            maxWidth: 420,
            borderRadius: 3,
            backdropFilter: 'blur(6px)',
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0 20px 80px rgba(0,0,0,0.12)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Stack
              spacing={3}
              component="form"
              onSubmit={handleSubmit}
              sx={{ width: '100%' }}
            >
              <Stack spacing={0.5}>
                <Typography variant="h5" fontWeight={700}>
                  Sign in
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Use the demo credentials below to sign in.
                </Typography>
              </Stack>

              {error && (
                <Alert severity="error" onClose={() => dispatch(clearError())}>
                  {error}
                </Alert>
              )}

              <TextField
                required
                label="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                fullWidth
                autoComplete="email"
                error={Boolean(emailError)}
                helperText={emailError ?? ' '}
                disabled={loading}
              />
              <TextField
                required
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                fullWidth
                autoComplete="current-password"
                error={Boolean(passwordError)}
                helperText={passwordError ?? ' '}
                disabled={loading}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    disabled={loading}
                  />
                }
                label="Remember me on this device"
                sx={{ m: 0 }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={
                  loading ? <CircularProgress size={18} color="inherit" /> : null
                }
              >
                {loading ? 'Signing in...' : 'Continue'}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

