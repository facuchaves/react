import styled from 'styled-components';
import AddEntityForm from './AddEntityForm';

export const modalBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {xs: 'calc(100% - 24px)', sm: 520},
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  borderRadius: 3,
  boxShadow: 24,
  p: {xs: 2, sm: 3},
};

export const StyledAddEntityForm = styled(AddEntityForm)`
  width: 100%;
  margin: 16px 0 0;
`;
