import {
  Alert,
  Box,
  Button,
  Grid2 as Grid,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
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
  const profile = useAppSelector(selectProfile);
  const meta = useAppSelector(selectProfileMeta);

  const [errors, setErrors] = useState<FieldError>({});
  const [showSuccess, setShowSuccess] = useState(false);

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
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const nextErrors = validate(profile);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;
      dispatch(saveProfile(profile)).then((action) => {
        if (saveProfile.fulfilled.match(action)) {
          setShowSuccess(true);
        }
      });
    },
    [validate, profile, dispatch, setErrors, setShowSuccess],
  );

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

  return (
    <Paper elevation={2} sx={{ p: { xs: 2, md: 3 } }}>
      <Stack spacing={3} component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={0.5}>
          <Typography variant="h5" fontWeight={700}>
            Profile
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Edit your personal information and save changes.
          </Typography>
        </Stack>

        {meta.error && (
          <Alert severity="error">{meta.error}</Alert>
        )}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Name"
              value={profile.name}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'name', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.name)}
              helperText={errors.name ?? ' '}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Phone"
              value={profile.phone}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'phone', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.phone)}
              helperText={errors.phone ?? ' '}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Job title"
              value={profile.jobTitle}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'jobTitle', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.jobTitle)}
              helperText={errors.jobTitle ?? ' '}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Years of experience"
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
              helperText={errors.yearsOfExperience ?? ' '}
              inputProps={{ min: 0 }}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              label="Address"
              value={profile.address}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'address', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.address)}
              helperText={errors.address ?? ' '}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              label="Working hours"
              value={profile.workingHours}
              onChange={(e) =>
                dispatch(setProfileField({ field: 'workingHours', value: e.target.value }))
              }
              fullWidth
              required
              error={Boolean(errors.workingHours)}
              helperText={errors.workingHours ?? ' '}
              placeholder="e.g., 9:00 AM - 5:00 PM"
            />
          </Grid>
        </Grid>

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button type="submit" variant="contained" disabled={meta.loading}>
            {meta.loading ? 'Saving...' : 'Save changes'}
          </Button>
        </Stack>
      </Stack>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        message="Profile saved successfully"
      />
    </Paper>
  );
}

