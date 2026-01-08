import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  Search as SearchIcon,
  LocationOn as LocationOnIcon,
  ArrowForward as ArrowForwardIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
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
  const [searchInput, setSearchInput] = useState(meta.searchTerm);

  const handleRetry = useCallback(() => {
    void dispatch(fetchUsers());
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    void dispatch(fetchUsers());
  }, [dispatch]);

  // Load users on first render only if the list is empty
  useEffect(() => {
    if (allUsers.length === 0 && !meta.loading) {
      void dispatch(fetchUsers());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount - check initial state

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchTerm(searchInput));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput, dispatch]);

  // Sync search input with Redux state when it changes externally
  useEffect(() => {
    setSearchInput(meta.searchTerm);
  }, [meta.searchTerm]);

  const totalPages = Math.ceil(meta.filteredTotal / meta.pageSize) || 1;

  const handlePrevPage = () => {
    if (meta.currentPage > 1) {
      dispatch(setCurrentPage(meta.currentPage - 1));
    }
  };

  const handleNextPage = () => {
    if (meta.currentPage < totalPages) {
      dispatch(setCurrentPage(meta.currentPage + 1));
    }
  };

  const handlePageClick = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
  };

  // Calculate which page numbers to show
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const current = meta.currentPage;
    const total = totalPages;

    if (total <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= total; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (current <= 3) {
        // Near the start
        for (let i = 2; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(total);
      } else if (current >= total - 2) {
        // Near the end
        pages.push('ellipsis');
        for (let i = total - 3; i <= total; i++) {
          pages.push(i);
        }
      } else {
        // In the middle
        pages.push('ellipsis');
        for (let i = current - 1; i <= current + 1; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(total);
      }
    }

    return pages;
  };

  return (
    <Box
      sx={{
        maxWidth: 1200,
        mx: 'auto',
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 3, sm: 4 },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 3 }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: '#212121',
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
          }}
        >
          User Management
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            variant="outlined"
            onClick={handleRefresh}
            disabled={meta.loading}
            sx={{
              borderColor: '#E0E0E0',
              color: '#616161',
              textTransform: 'none',
              borderRadius: 2,
              px: 2,
              '&:hover': {
                borderColor: '#BDBDBD',
                backgroundColor: '#FAFAFA',
              },
              '&:disabled': {
                borderColor: '#E0E0E0',
                color: '#BDBDBD',
              },
            }}
          >
            {meta.loading ? 'Refreshing...' : 'Refresh'}
          </Button>
        </Box>
      </Stack>

      {/* Search Bar */}
      <TextField
        fullWidth
        placeholder="Search by name, email..."
        value={searchInput ?? ''}
        onChange={(e) => setSearchInput(e.target.value)}
        sx={{
          mb: 3,
          '& .MuiOutlinedInput-root': {
            borderRadius: 3,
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
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#9E9E9E' }} />
            </InputAdornment>
          ),
        }}
      />

      {/* Section Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Typography
          sx={{
            fontSize: '0.875rem',
            fontWeight: 500,
            color: '#9E9E9E',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          ALL USERS
        </Typography>
        <Box
          sx={{
            backgroundColor: '#1976D2',
            color: '#ffffff',
            px: 2,
            py: 0.5,
            borderRadius: 2,
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          Total: {meta.filteredTotal}
        </Box>
      </Stack>

      {/* Users List */}
      {meta.loading ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
          }}
        >
          <CircularProgress size={32} />
        </Box>
      ) : meta.error ? (
        <Stack
          spacing={2}
          alignItems="center"
          justifyContent="center"
          sx={{ py: 8 }}
        >
          <ErrorOutlineIcon color="error" sx={{ fontSize: 48 }} />
          <Typography color="error" variant="body1" fontWeight={500}>
            {meta.error}
          </Typography>
          <Button
            variant="contained"
            onClick={handleRetry}
            disabled={meta.loading}
            sx={{
              backgroundColor: '#1976D2',
              '&:hover': {
                backgroundColor: '#1565C0',
              },
            }}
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
            py: 8,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            No users found.
          </Typography>
        </Box>
      ) : (
        <Stack spacing={0}>
          {users.map((user) => (
            <Box
              key={user.id}
              onClick={() => handleUserClick(user)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 2,
                cursor: 'pointer',
                borderBottom: '1px solid #F5F5F5',
                '&:hover': {
                  backgroundColor: '#FAFAFA',
                },
                '&:last-child': {
                  borderBottom: 'none',
                },
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                <Avatar
                  src={user.avatar}
                  alt={user.fullName}
                  sx={{ width: 48, height: 48 }}
                />
                <Stack spacing={0.5} sx={{ flex: 1 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: '#212121',
                      fontSize: '0.9375rem',
                    }}
                  >
                    {user.fullName}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#757575',
                      fontSize: '0.875rem',
                    }}
                  >
                    {user.email}
                  </Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <LocationOnIcon
                      sx={{
                        fontSize: 16,
                        color: '#9E9E9E',
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#757575',
                        fontSize: '0.875rem',
                      }}
                    >
                      {user.city}, {user.country}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
              <ArrowForwardIcon
                sx={{
                  color: '#9E9E9E',
                  fontSize: 20,
                }}
              />
            </Box>
          ))}
        </Stack>
      )}

      {/* Pagination */}
      {meta.filteredTotal > meta.pageSize && users.length > 0 && (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1}
          sx={{ mt: 4 }}
        >
          <Button
            variant="outlined"
            onClick={handlePrevPage}
            disabled={meta.currentPage === 1}
            startIcon={<ChevronLeftIcon />}
            sx={{
              borderColor: '#E0E0E0',
              color: '#616161',
              textTransform: 'none',
              borderRadius: 2,
              px: 2,
              minWidth: 80,
              '&:hover': {
                borderColor: '#BDBDBD',
                backgroundColor: '#FAFAFA',
              },
              '&:disabled': {
                borderColor: '#E0E0E0',
                color: '#BDBDBD',
              },
            }}
          >
            Prev
          </Button>

          {/* Page Numbers */}
          <Stack direction="row" spacing={0.5} alignItems="center">
            {getPageNumbers().map((page, index) => {
              if (page === 'ellipsis') {
                return (
                  <Typography
                    key={`ellipsis-${index}`}
                    sx={{
                      px: 1,
                      color: '#9E9E9E',
                      fontSize: '0.9375rem',
                    }}
                  >
                    ...
                  </Typography>
                );
              }

              const pageNum = page as number;
              const isActive = pageNum === meta.currentPage;

              return (
                <Button
                  key={pageNum}
                  onClick={() => handlePageClick(pageNum)}
                  sx={{
                    minWidth: 40,
                    height: 40,
                    borderRadius: 2,
                    fontSize: '0.9375rem',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? '#ffffff' : '#616161',
                    backgroundColor: isActive ? '#1976D2' : 'transparent',
                    border: isActive ? 'none' : '1px solid #E0E0E0',
                    '&:hover': {
                      backgroundColor: isActive ? '#1565C0' : '#FAFAFA',
                      borderColor: isActive ? '#1565C0' : '#BDBDBD',
                    },
                  }}
                >
                  {pageNum}
                </Button>
              );
            })}
          </Stack>

          <Button
            variant="contained"
            onClick={handleNextPage}
            disabled={meta.currentPage === totalPages}
            endIcon={<ChevronRightIcon />}
            sx={{
              backgroundColor: '#1976D2',
              color: '#ffffff',
              textTransform: 'none',
              borderRadius: 2,
              px: 2,
              minWidth: 80,
              '&:hover': {
                backgroundColor: '#1565C0',
              },
              '&:disabled': {
                backgroundColor: '#BDBDBD',
                color: '#ffffff',
              },
            }}
          >
            Next
          </Button>
        </Stack>
      )}

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </Box>
  );
}

