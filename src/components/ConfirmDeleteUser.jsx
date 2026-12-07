import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function ConfirmDeleteUser({
  open,
  userName,
  onCancel,
  onConfirm,
  userRole
}) {
  return (
    <>
      <Dialog
        open={open}
        onClose={onCancel}
        aria-labelledby="snackbar-dialog-title"
      >
        <DialogTitle id="snackbar-dialog-title">Delete { userRole === "ADMIN" ? "Admin" : "User"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="snackbar-dialog-description">
            Are you sure you want to delete {userName} ? This action cann't be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onCancel}>Cancel</Button>
          <Button onClick={onConfirm}>Delete { userRole === "ADMIN" ? "Admin" : "User"}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}