import { Box } from '@mui/material';
import Profile from '../features/profile/Profile';

export default function ProfilePage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#ffffff',
        pb: 4,
      }}
    >
      <Profile />
    </Box>
  );
}

