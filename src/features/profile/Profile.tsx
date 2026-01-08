import {
  Alert,
  Avatar,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Link,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  Phone as PhoneIcon,
  EmojiEvents as EmojiEventsIcon,
  AccessTime as AccessTimeIcon,
  LocationOn as LocationOnIcon,
  Edit as EditIcon,
  CheckCircle as CheckCircleIcon,
  ErrorOutline as ErrorOutlineIcon,
} from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  saveProfile,
  selectProfile,
  selectProfileMeta,
  setProfileField,
} from './profileSlice';

type FieldError = Partial<Record<keyof ReturnType<typeof selectProfile>, string>>;

export default function Profile() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const profile = useAppSelector(selectProfile);
  const meta = useAppSelector(selectProfileMeta);

  const [errors, setErrors] = useState<FieldError>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = useMemo(
    () => (data: typeof profile) => {
      const nextErrors: FieldError = {};
      if (!data.name.trim()) nextErrors.name = 'Name is required';
      
      if (!data.phone.trim()) {
        nextErrors.phone = 'Phone is required';
      } else {
        // Validate phone format (allows digits, spaces, dashes, plus, parentheses)
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(data.phone)) {
          nextErrors.phone = 'Please enter a valid phone number';
        }
      }
      
      if (!data.jobTitle.trim()) nextErrors.jobTitle = 'Job title is required';
      
      if (data.yearsOfExperience === null || Number.isNaN(data.yearsOfExperience)) {
        nextErrors.yearsOfExperience = 'Years of experience is required';
      } else if (data.yearsOfExperience < 0) {
        nextErrors.yearsOfExperience = 'Must be zero or more';
      } else if (data.yearsOfExperience > 50) {
        nextErrors.yearsOfExperience = 'Please enter a reasonable number (max 50)';
      }
      
      if (!data.address.trim()) nextErrors.address = 'Address is required';
      if (!data.workingHours.trim()) nextErrors.workingHours = 'Working hours are required';
      return nextErrors;
    },
    [],
  );

  const handleSubmit = useCallback(
    (event?: React.FormEvent<HTMLFormElement>) => {
      if (event) event.preventDefault();
      const nextErrors = validate(profile);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;
      setIsSubmitting(true);
      dispatch(saveProfile(profile)).then((action) => {
        setIsSubmitting(false);
        if (saveProfile.fulfilled.match(action)) {
          setShowSuccess(true);
        }
      });
    },
    [validate, profile, dispatch],
  );

  const handleCancel = () => {
    navigate('/dashboard');
  };

  // Memoize Snackbar open condition to avoid unnecessary re-renders
  const snackbarOpen = useMemo(
    () => showSuccess && !meta.loading && !meta.error,
    [showSuccess, meta.loading, meta.error],
  );

  useEffect(() => {
    if (meta.error) {
      setShowSuccess(false);
    }
  }, [meta.error]);

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: 'auto',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 4 },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 4 }}
      >
        <Link
          component="button"
          onClick={handleCancel}
          sx={{
            display: 'flex',
            alignItems: 'center',
            color: '#1976D2',
            textDecoration: 'none',
            fontSize: '0.9375rem',
            fontWeight: 500,
            '&:hover': {
              textDecoration: 'underline',
            },
          }}
        >
          <ArrowBackIcon sx={{ mr: 0.5, fontSize: 20 }} />
          Back
        </Link>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: '#212121',
            fontSize: { xs: '1.25rem', sm: '1.5rem' },
          }}
        >
          Edit Profile
        </Typography>
        <Link
          component="button"
          onClick={() => handleSubmit()}
          sx={{
            color: '#1976D2',
            textDecoration: 'none',
            fontSize: '0.9375rem',
            fontWeight: 600,
            '&:hover': {
              textDecoration: 'underline',
            },
            '&:disabled': {
              color: '#BDBDBD',
              cursor: 'not-allowed',
            },
          }}
          disabled={isSubmitting || meta.loading}
        >
          Save
        </Link>
      </Stack>

      {meta.error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {meta.error}
        </Alert>
      )}

      <Stack spacing={4} component="form" onSubmit={handleSubmit} noValidate>
        {/* Profile Picture Section */}
        <Stack spacing={2} alignItems="center">
          <Box sx={{ position: 'relative' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                bgcolor: '#E3F2FD',
                color: '#1976D2',
                fontSize: '2.5rem',
                fontWeight: 600,
              }}
            >
              {getInitials(profile.name)}
            </Avatar>
            <IconButton
              sx={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 36,
                height: 36,
                backgroundColor: '#1976D2',
                color: '#ffffff',
                border: '3px solid #ffffff',
                '&:hover': {
                  backgroundColor: '#1565C0',
                },
              }}
            >
              <EditIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
          <Link
            component="button"
            sx={{
              color: '#1976D2',
              textDecoration: 'none',
              fontSize: '0.9375rem',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Change Photo
          </Link>
        </Stack>

        {/* Form Fields */}
        <Stack spacing={3}>
          {/* Full Name */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#212121',
                mb: 1,
              }}
            >
              Full Name
            </Typography>
            <TextField
              value={profile.name}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'name', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.name)}
              placeholder="Enter your full name"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: errors.name ? '#D32F2F' : '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: errors.name ? '#D32F2F' : '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: errors.name ? '#D32F2F' : '#1976D2',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: !errors.name && profile.name ? (
                  <InputAdornment position="end">
                    <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: 20 }} />
                  </InputAdornment>
                ) : errors.name ? (
                  <InputAdornment position="end">
                    <ErrorOutlineIcon sx={{ color: '#D32F2F', fontSize: 20 }} />
                  </InputAdornment>
                ) : null,
              }}
            />
            {errors.name && (
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: '#D32F2F',
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {errors.name}
              </Typography>
            )}
          </Box>

          {/* Job Title */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#212121',
                mb: 1,
              }}
            >
              Job Title
            </Typography>
            <TextField
              value={profile.jobTitle}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'jobTitle', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.jobTitle)}
              placeholder="Enter your job title"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: errors.jobTitle ? '#D32F2F' : '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: errors.jobTitle ? '#D32F2F' : '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: errors.jobTitle ? '#D32F2F' : '#1976D2',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <WorkIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />
            {errors.jobTitle && (
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: '#D32F2F',
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {errors.jobTitle}
              </Typography>
            )}
          </Box>

          {/* Phone Number */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#212121',
                mb: 1,
              }}
            >
              Phone Number
            </Typography>
            <TextField
              value={profile.phone}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'phone', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.phone)}
              placeholder="Enter your phone number"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: errors.phone ? '#D32F2F' : '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: errors.phone ? '#D32F2F' : '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: errors.phone ? '#D32F2F' : '#1976D2',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIcon sx={{ color: errors.phone ? '#D32F2F' : '#9E9E9E', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: errors.phone ? (
                  <InputAdornment position="end">
                    <ErrorOutlineIcon sx={{ color: '#D32F2F', fontSize: 20 }} />
                  </InputAdornment>
                ) : null,
              }}
            />
            {errors.phone && (
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: '#D32F2F',
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {errors.phone}
              </Typography>
            )}
          </Box>

          {/* Years of Experience */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#212121',
                mb: 1,
              }}
            >
              Years of Experience
            </Typography>
            <TextField
              type="number"
              value={profile.yearsOfExperience ?? ''}
              onChange={(e) =>
                dispatch(
                  setProfileField({
                    field: 'yearsOfExperience',
                    value: e.target.value === '' ? null : Number(e.target.value),
                  }),
                )
              }
              fullWidth
              required
              error={Boolean(errors.yearsOfExperience)}
              placeholder="Enter years of experience"
              inputProps={{ min: 0 }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: errors.yearsOfExperience ? '#D32F2F' : '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: errors.yearsOfExperience ? '#D32F2F' : '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: errors.yearsOfExperience ? '#D32F2F' : '#1976D2',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmojiEventsIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />
            {errors.yearsOfExperience && (
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: '#D32F2F',
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {errors.yearsOfExperience}
              </Typography>
            )}
          </Box>

          {/* Working Hours */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#212121',
                mb: 1,
              }}
            >
              Working Hours
            </Typography>
            <TextField
              value={profile.workingHours}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'workingHours', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.workingHours)}
              placeholder="09:00 AM - 05:00 PM"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: errors.workingHours ? '#D32F2F' : '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: errors.workingHours ? '#D32F2F' : '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: errors.workingHours ? '#D32F2F' : '#1976D2',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccessTimeIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />
            {errors.workingHours && (
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: '#D32F2F',
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {errors.workingHours}
              </Typography>
            )}
          </Box>

          {/* Address */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#212121',
                mb: 1,
              }}
            >
              Address
            </Typography>
            <TextField
              value={profile.address}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'address', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.address)}
              placeholder="Enter your address"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  backgroundColor: '#F5F5F5',
                  '& fieldset': {
                    borderColor: errors.address ? '#D32F2F' : '#E0E0E0',
                  },
                  '&:hover fieldset': {
                    borderColor: errors.address ? '#D32F2F' : '#BDBDBD',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: errors.address ? '#D32F2F' : '#1976D2',
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOnIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                  </InputAdornment>
                ),
              }}
            />
            {errors.address && (
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  color: '#D32F2F',
                  mt: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
                {errors.address}
              </Typography>
            )}
          </Box>
        </Stack>

        {/* Action Buttons */}
        <Stack spacing={2}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting || meta.loading}
            sx={{
              backgroundColor: '#1976D2',
              color: '#ffffff',
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              fontSize: '0.9375rem',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#1565C0',
              },
              '&:disabled': {
                backgroundColor: '#BDBDBD',
              },
            }}
          >
            {isSubmitting || meta.loading ? 'Saving...' : 'Save Changes'}
          </Button>
          <Link
            component="button"
            onClick={handleCancel}
            sx={{
              textAlign: 'center',
              color: '#616161',
              textDecoration: 'none',
              fontSize: '0.9375rem',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Cancel
          </Link>
        </Stack>
      </Stack>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        message="Profile saved successfully"
      />
    </Box>
  );
}

