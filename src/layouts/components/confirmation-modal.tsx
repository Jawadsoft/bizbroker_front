// ConfirmationModal.tsx
import { Modal, Box, Button, Typography, useTheme } from '@mui/material';

interface ConfirmationModalProps {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmationModal({
  open,
  title,
  message,
  onClose,
  onConfirm,
}: ConfirmationModalProps) {
  const theme = useTheme();
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="confirmation-modal-title"
      aria-describedby="confirmation-modal-description"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          maxWidth: 514,
          width: '100%',
          bgcolor: theme.palette.common.white,
          px: 4,
          py: 6,
          borderRadius: 1,
        }}
      >
        <Typography
          variant="h6"
          id="confirmation-modal-title"
          sx={{ fontSize: '1rem', fontWeight: 600, textAlign: 'center', color: '#000' }}
        >
          {title}
        </Typography>
        <Typography
          id="confirmation-modal-description"
          sx={{ mt: 2, fontSize: '1.2rem', fontWeight: 400, textAlign: 'center', color: '#000' }}
        >
          {message}
        </Typography>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Button variant="contained" color="primary" onClick={onConfirm} sx={{ flex: 1 , borderRadius: '3px' , py: 1 }}>
            Yes
          </Button>
          <Button variant="contained" color="primary" onClick={onClose} sx={{ flex: 1 , borderRadius: '3px' , py: 1 }}>
            No
          </Button>
        </Box>
        <Button onClick={onClose} variant="text" sx={{ position: 'absolute', top: 20, right: 20 }}>
                <img alt="Cross Icon" src="/assets/icons/glass/ic-glass-cross.svg" />
              </Button>
      </Box>

       
    </Modal>
  );
}
