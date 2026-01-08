import { Box } from '@mui/material';
import UsersList from '../features/users/UsersList';

export default function DashboardPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#ffffff',
        pb: 10,
      }}
    >
      <UsersList />
    </Box>
  );
}
