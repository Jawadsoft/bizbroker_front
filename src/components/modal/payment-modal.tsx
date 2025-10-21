import {
  Box,
  Modal,
  useTheme,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Button,
} from '@mui/material';

interface PaymentTableModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  userData: { name: string; dateOfJoining: string; total: number; subscriptionPlan: string, status: string } | null;
}

export function PaymentTableModal({ open, title, onClose, userData }: PaymentTableModalProps) {
  const theme = useTheme();

  if (!userData) return null;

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
          maxWidth: 940,
          width: '100%',
          bgcolor: theme.palette.common.white,
          px: 4,
          py: 5,
          borderRadius: 1,
        }}
      >
        <Typography
          id="confirmation-modal-title"
          sx={{
            fontSize: '30px',
            fontWeight: 500,
            textAlign: 'center',
            color: theme.palette.grey[700],
            mb: 2,
          }}
        >
          {title}
        </Typography>
        {["username@domain.com", '+1 234 567 8956', '(Individual)'].map((item, index) => (
            <Typography
                key={index}
                id="confirmation-modal-description"
                sx={{
                    fontSize: '0.875rem',
                    fontWeight: 400,
                    textAlign: 'center',
                    color: theme.palette.grey[600],
                }}
            >
                {item}
            </Typography>
        ))}
        <TableContainer sx={{ my: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell>Amount Spend</TableCell>
                <TableCell>Past Subscription Type</TableCell>
                <TableCell>Date </TableCell>
                <TableCell align="center">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow
                sx={{
                  ':not(:last-child) td': { borderBottom: 1, borderColor: theme.palette.grey[300] },
                }}
              >
                <TableCell>{userData.name}</TableCell>
                <TableCell>${userData.total}</TableCell>
                <TableCell>
                  <Chip
                    label={userData.subscriptionPlan}
                    sx={{
                      background:
                        userData.subscriptionPlan === 'Yearly'
                          ? theme.palette.grey[400]
                          : '#00B78B4D',
                      minWidth: '120px',
                    }}
                  />
                </TableCell>
                <TableCell>{userData.dateOfJoining}</TableCell>
                <TableCell>{userData.status}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <Button onClick={onClose} variant="text" sx={{ position: 'absolute', top: 20, right: 20 }}>
            <img alt="Purchase orders" src="/assets/icons/glass/ic-glass-cross.svg" />
        </Button>
      </Box>
    </Modal>
  );
}
