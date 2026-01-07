import {
  Avatar,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { User } from './usersSlice';

type UserModalProps = {
  user: User | null;
  onClose: () => void;
};

export default function UserModal({ user, onClose }: UserModalProps) {
  const open = Boolean(user);
  const titleId = 'user-modal-title';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby={titleId}
    >
      {user && (
        <>
          <DialogTitle
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pr: 1,
            }}
          >
            <Typography id={titleId} variant="subtitle1" fontWeight={600}>
              User details
            </Typography>
            <IconButton size="small" onClick={onClose}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} alignItems="center">
              <Avatar
                src={user.avatar}
                alt={user.fullName}
                sx={{ width: 72, height: 72 }}
              />
              <Stack spacing={0.5} alignItems="center">
                <Typography variant="h6">{user.fullName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.phone}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.city}, {user.country}
                </Typography>
              </Stack>
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}

