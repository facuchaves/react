import React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import i18n from 'i18next';

type Props = {
  open: boolean;
  onStay: () => void;
  onLeave: () => void;
};

const UnsavedChangesDialog = ({open, onStay, onLeave}: Props) => (
  <Dialog
    open={open}
    onClose={onStay}
    data-testid="unsaved_changes_dialog_id"
    aria-labelledby="unsaved-dialog-title"
    aria-describedby="unsaved-dialog-description">
    <DialogTitle id="unsaved-dialog-title">
      {i18n.t<string>('common.unsaved.title')}
    </DialogTitle>
    <DialogContent>
      <DialogContentText id="unsaved-dialog-description">
        {i18n.t<string>('common.unsaved.body')}
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button onClick={onStay} data-testid="unsaved_stay_button_id">
        {i18n.t<string>('common.unsaved.stay')}
      </Button>
      <Button onClick={onLeave} data-testid="unsaved_leave_button_id">
        {i18n.t<string>('common.unsaved.leave')}
      </Button>
    </DialogActions>
  </Dialog>
);

export default UnsavedChangesDialog;
