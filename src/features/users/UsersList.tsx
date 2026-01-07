import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Pagination,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { useCallback, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  fetchUsers,
  selectAllUsers,
  selectPaginatedUsers,
  selectUsersMeta,
  setCurrentPage,
  setSearchTerm,
  User,
} from './usersSlice';
import UserModal from './UserModal';

export default function UsersList() {
  const dispatch = useAppDispatch();
  const allUsers = useAppSelector(selectAllUsers);
  const users = useAppSelector(selectPaginatedUsers);
  const meta = useAppSelector(selectUsersMeta);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleRetry = useCallback(() => {
    void dispatch(fetchUsers());
  }, [dispatch]);

  // Load users on first render only if the list is empty
  useEffect(() => {
    if (allUsers.length === 0 && !meta.loading) {
      void dispatch(fetchUsers());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount - check initial state

  const totalPages = Math.ceil(meta.filteredTotal / meta.pageSize) || 1;

  return (
    <Stack spacing={2}>
      <Typography variant="h5" fontWeight={600}>
        Users
      </Typography>

      <TextField
        size="small"
        label="Search users"
        placeholder="Search by name, email, city or country"
        value={meta.searchTerm ?? ''}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        sx={{ maxWidth: 360 }}
      />

      <Paper variant="outlined" sx={{ p: 2, minHeight: 200 }}>
        {meta.loading ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              py: 6,
            }}
          >
            <CircularProgress size={28} />
          </Box>
        ) : meta.error ? (
          <Stack
            spacing={2}
            alignItems="center"
            justifyContent="center"
            sx={{ py: 4 }}
          >
            <ErrorOutlineIcon color="error" sx={{ fontSize: 48 }} />
            <Typography color="error" variant="body1" fontWeight={500}>
              {meta.error}
            </Typography>
            <Button
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={handleRetry}
              disabled={meta.loading}
            >
              {meta.loading ? 'Retrying...' : 'Retry'}
            </Button>
          </Stack>
        ) : users.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              py: 4,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              No users found.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={1.5}>
            {users.map((user) => (
              <Stack
                key={user.id}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  px: 1,
                  py: 0.75,
                  borderRadius: 1,
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar src={user.avatar} alt={user.fullName} />
                  <Stack spacing={0.25}>
                    <Typography variant="body1" fontWeight={500}>
                      {user.fullName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Stack>
                </Stack>

                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Chip
                    size="small"
                    label={`${user.city}, ${user.country}`}
                    variant="outlined"
                    aria-label={`Location: ${user.city}, ${user.country}`}
                  />
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => setSelectedUser(user)}
                    aria-label={`View details for ${user.fullName}`}
                  >
                    View details
                  </Button>
                </Stack>
              </Stack>
            ))}
          </Stack>
        )}
      </Paper>

      {meta.filteredTotal > meta.pageSize && (
        <Stack direction="row" justifyContent="flex-end">
          <Pagination
            count={totalPages}
            page={meta.currentPage}
            onChange={(_, page) => dispatch(setCurrentPage(page))}
            size="small"
            color="primary"
          />
        </Stack>
      )}

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </Stack>
  );
}

