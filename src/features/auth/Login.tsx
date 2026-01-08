import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  LockOutlined,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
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
  const [showPassword, setShowPassword] = useState(false);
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
        remember: true,
      }),
    );
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        p: { xs: 3, sm: 4 },
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: '100%',
          maxWidth: 420,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Stack spacing={3} sx={{ width: '100%' }}>
          {/* Icon */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              mb: 1,
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                backgroundColor: '#E3F2FD',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LockOutlined
                sx={{
                  fontSize: 28,
                  color: '#1976D2',
                }}
              />
            </Box>
          </Box>

          {/* Header */}
          <Stack spacing={0.5} sx={{ textAlign: 'center' }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: '#212121',
                fontSize: { xs: '1.75rem', sm: '2rem' },
              }}
            >
              Welcome back
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#616161',
                fontWeight: 400,
                fontSize: '0.9375rem',
              }}
            >
              Please enter your details to sign in.
            </Typography>
          </Stack>

          {error && (
            <Alert severity="error" onClose={() => dispatch(clearError())}>
              {error}
            </Alert>
          )}

          {/* Email Input */}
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
            placeholder="name@company.com"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: '#F5F5F5',
                '& fieldset': {
                  borderColor: '#E0E0E0',
                },
                '&:hover fieldset': {
                  borderColor: '#BDBDBD',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#1976D2',
                },
              },
            }}
          />

          {/* Password Input */}
          <Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 0.5,
              }}
            >
              <Typography
                component="label"
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#212121',
                }}
              >
                Password
              </Typography>
              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  // Handle forgot password
                }}
                sx={{
                  fontSize: '0.875rem',
                  color: '#1976D2',
                  textDecoration: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                Forgot Password?
              </Link>
            </Box>
            <TextField
              required
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              fullWidth
              autoComplete="current-password"
              error={Boolean(passwordError)}
              helperText={passwordError ?? ' '}
              disabled={loading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1976D2',
                  },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleTogglePasswordVisibility}
                      edge="end"
                      sx={{ color: '#757575' }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Sign In Button */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            fullWidth
            sx={{
              backgroundColor: '#1976D2',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.9375rem',
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#1565C0',
              },
              '&:disabled': {
                backgroundColor: '#BDBDBD',
              },
            }}
            startIcon={
              loading ? <CircularProgress size={18} color="inherit" /> : null
            }
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>

          {/* Divider */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              my: 1,
            }}
          >
            <Divider sx={{ flex: 1 }} />
            <Typography
              sx={{
                px: 2,
                color: '#9E9E9E',
                fontSize: '0.875rem',
                fontWeight: 400,
              }}
            >
              Or continue with
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Box>

          {/* Social Login Buttons */}
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderColor: '#E0E0E0',
                color: '#212121',
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9375rem',
                '&:hover': {
                  borderColor: '#BDBDBD',
                  backgroundColor: '#FAFAFA',
                },
              }}
              startIcon={
                <Box
                  component="span"
                  sx={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: '#212121',
                  }}
                >
                  G
                </Box>
              }
            >
              Google
            </Button>
            <Button
              variant="outlined"
              fullWidth
              sx={{
                borderColor: '#E0E0E0',
                color: '#212121',
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9375rem',
                '&:hover': {
                  borderColor: '#BDBDBD',
                  backgroundColor: '#FAFAFA',
                },
              }}
              startIcon={
                <Box
                  component="svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  sx={{ color: '#212121' }}
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </Box>
              }
            >
              GitHub
            </Button>
          </Stack>

          {/* Footer */}
          <Box
            sx={{
              textAlign: 'center',
              mt: 1,
            }}
          >
            <Typography
              component="span"
              sx={{
                fontSize: '0.9375rem',
                color: '#616161',
                fontWeight: 400,
              }}
            >
              Don't have an account?{' '}
            </Typography>
            <Link
              href="#"
              onClick={(e) => {
                e.preventDefault();
                // Handle sign up navigation
              }}
              sx={{
                fontSize: '0.9375rem',
                color: '#1976D2',
                textDecoration: 'none',
                fontWeight: 500,
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              Sign up
            </Link>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

