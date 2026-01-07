import { Container, Paper, Stack, Typography, Divider } from '@mui/material';
import UsersList from '../features/users/UsersList';

export default function DashboardPage() {
  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
      <Stack spacing={3}>
        <Paper elevation={2} sx={{ p: 4 }}>
          <Stack spacing={2}>
            <Typography variant="h4" component="h1">
              Dashboard
            </Typography>
            <Typography variant="body1">
              Welcome back! This route is protected.
            </Typography>
          </Stack>
        </Paper>

        <Paper elevation={2} sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="h5" component="h2" fontWeight={600}>
                Users dashboard
              </Typography>
            </Stack>
            <Divider />
            <UsersList />
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}
