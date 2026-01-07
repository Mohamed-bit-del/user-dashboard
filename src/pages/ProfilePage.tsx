import { Container, Stack } from '@mui/material';
import Profile from '../features/profile/Profile';

export default function ProfilePage() {
  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Stack spacing={3}>
        <Profile />
      </Stack>
    </Container>
  );
}

