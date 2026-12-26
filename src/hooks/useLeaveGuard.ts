import {useState} from 'react';
import useUnsavedChanges from './useUnsavedChanges';

const useLeaveGuard = (dirty: boolean, onLeave: () => void) => {
  const [open, setOpen] = useState(false);
  useUnsavedChanges(dirty);

  const requestLeave = () => {
    if (dirty) {
      setOpen(true);
      return;
    }
    onLeave();
  };

  const stay = () => setOpen(false);

  const leave = () => {
    setOpen(false);
    onLeave();
  };

  return {open, requestLeave, stay, leave};
};

export default useLeaveGuard;
