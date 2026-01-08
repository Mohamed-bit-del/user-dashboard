import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import {
  Close as CloseIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationOnIcon,
  Edit as EditIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import type { User } from './usersSlice';

type UserModalProps = {
  user: User | null;
  onClose: () => void;
};

export default function UserModal({ user, onClose }: UserModalProps) {
  const open = Boolean(user);

  // Generate a job title based on user data (placeholder)
  const getJobTitle = (user: User) => {
    const titles = ['Software Engineer', 'Product Manager', 'Designer', 'Developer', 'Analyst'];
    const index = user.id.charCodeAt(0) % titles.length;
    return titles[index];
  };

  // Generate full address
  const getAddress = (user: User) => {
    return `${user.street}, ${user.city}, ${user.state} ${user.postcode}, ${user.country}`;
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          maxHeight: '90vh',
          overflow: 'auto',
        },
      }}
    >
      {user && (
        <Box>
          {/* Header */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ px: 3, pt: 3, pb: 2 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: '#212121',
                fontSize: '1.25rem',
              }}
            >
              User Details
            </Typography>
            <IconButton
              onClick={onClose}
              sx={{
                color: '#616161',
                '&:hover': {
                  backgroundColor: '#F5F5F5',
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* User Profile Section */}
          <Stack spacing={1.5} alignItems="center" sx={{ px: 3, pb: 3 }}>
            <Avatar
              src={user.avatar}
              alt={user.fullName}
              sx={{ width: 80, height: 80 }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: '#212121',
                fontSize: '1.25rem',
              }}
            >
              {user.fullName}
            </Typography>
            <Chip
              label={getJobTitle(user)}
              sx={{
                backgroundColor: '#F5F5F5',
                color: '#616161',
                fontWeight: 500,
                fontSize: '0.875rem',
                height: 28,
                borderRadius: 2,
              }}
            />
          </Stack>

          {/* Contact Information Section */}
          <Box sx={{ px: 3, pb: 3 }}>
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#9E9E9E',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                mb: 2,
              }}
            >
              CONTACT INFORMATION
            </Typography>

            <Stack spacing={1.5}>
              {/* Email */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 1.5,
                  borderRadius: 2,
                  backgroundColor: '#FAFAFA',
                  border: '1px solid #F0F0F0',
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: '#E3F2FD',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 1.5,
                    flexShrink: 0,
                  }}
                >
                  <EmailIcon sx={{ color: '#1976D2', fontSize: 18 }} />
                </Box>
                <Stack sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: '0.8125rem',
                      color: '#616161',
                      mb: 0.25,
                    }}
                  >
                    Email
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.875rem',
                      color: '#212121',
                      fontWeight: 500,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {user.email}
                  </Typography>
                </Stack>
                <IconButton
                  size="small"
                  sx={{
                    color: '#9E9E9E',
                    ml: 0.5,
                    flexShrink: 0,
                    '&:hover': {
                      backgroundColor: '#F5F5F5',
                    },
                  }}
                >
                  <ArrowForwardIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Phone */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 1.5,
                  borderRadius: 2,
                  backgroundColor: '#FAFAFA',
                  border: '1px solid #F0F0F0',
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: '#E3F2FD',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 1.5,
                    flexShrink: 0,
                  }}
                >
                  <PhoneIcon sx={{ color: '#1976D2', fontSize: 18 }} />
                </Box>
                <Stack sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: '0.8125rem',
                      color: '#616161',
                      mb: 0.25,
                    }}
                  >
                    Phone
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.875rem',
                      color: '#212121',
                      fontWeight: 500,
                    }}
                  >
                    {user.phone}
                  </Typography>
                </Stack>
                <IconButton
                  size="small"
                  sx={{
                    color: '#9E9E9E',
                    ml: 0.5,
                    flexShrink: 0,
                    '&:hover': {
                      backgroundColor: '#F5F5F5',
                    },
                  }}
                >
                  <ArrowForwardIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Address */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 1.5,
                  borderRadius: 2,
                  backgroundColor: '#FAFAFA',
                  border: '1px solid #F0F0F0',
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: '#E3F2FD',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 1.5,
                    flexShrink: 0,
                  }}
                >
                  <LocationOnIcon sx={{ color: '#1976D2', fontSize: 18 }} />
                </Box>
                <Stack sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: '0.8125rem',
                      color: '#616161',
                      mb: 0.25,
                    }}
                  >
                    Address
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.875rem',
                      color: '#212121',
                      fontWeight: 500,
                    }}
                  >
                    {getAddress(user)}
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1,
                    backgroundColor: '#E0E0E0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ml: 1,
                    flexShrink: 0,
                  }}
                >
                  <LocationOnIcon sx={{ color: '#9E9E9E', fontSize: 20 }} />
                </Box>
              </Box>
            </Stack>
          </Box>

          {/* Edit Button */}
          <Box sx={{ px: 3, pt: 2, pb: 3 }}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<EditIcon />}
              sx={{
                backgroundColor: '#1976D2',
                color: '#ffffff',
                py: 1.25,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '0.9375rem',
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: '#1565C0',
                },
              }}
              onClick={() => {
                // Handle edit user
                console.log('Edit user clicked');
              }}
            >
              Edit User
            </Button>
          </Box>
        </Box>
      )}
    </Dialog>
  );
}

