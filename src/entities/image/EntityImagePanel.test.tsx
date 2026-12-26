import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import EntityImagePanel from './EntityImagePanel';
import {
  deleteEntityImage,
  uploadEntityImage,
} from '../../services/entityService';
import '../../i18n';

vi.mock('../../services/entityService');

const entity = {
  id: 4,
  name: 'Detalle',
  score: 12,
  description: 'Texto',
  active: true,
  status: 'ACTIVE' as const,
  dueDate: '2026-12-31',
  contact: {email: 'detalle@example.com', phone: null},
  imageUrl: null as string | null,
};

beforeEach(() => {
  vi.clearAllMocks();
});

test('uploads a file and shows the preview', async () => {
  const onChange = vi.fn();
  const file = new File(['img'], 'a.png', {type: 'image/png'});
  vi.mocked(uploadEntityImage).mockResolvedValue({
    ...entity,
    imageUrl: 'http://localhost:8080/uploads/entities/4/a.png',
  });

  render(<EntityImagePanel entity={entity} onChange={onChange} />);

  fireEvent.change(screen.getByTestId('entity_image_input_id'), {
    target: {files: [file]},
  });

  await waitFor(() =>
    expect(uploadEntityImage).toHaveBeenCalledWith(4, file),
  );
  expect(onChange).toHaveBeenCalledWith(
    expect.objectContaining({
      imageUrl: 'http://localhost:8080/uploads/entities/4/a.png',
    }),
  );
});

test('deletes the current image', async () => {
  const onChange = vi.fn();
  vi.mocked(deleteEntityImage).mockResolvedValue(entity);

  render(
    <EntityImagePanel
      entity={{
        ...entity,
        imageUrl: 'http://localhost:8080/uploads/entities/4/a.png',
      }}
      onChange={onChange}
    />,
  );

  fireEvent.click(screen.getByTestId('entity_image_delete_id'));

  await waitFor(() => expect(deleteEntityImage).toHaveBeenCalledWith(4));
  expect(onChange).toHaveBeenCalledWith(entity);
});

test('shows API errors from an invalid upload', async () => {
  vi.mocked(uploadEntityImage).mockRejectedValue(
    new Error('File type is not allowed'),
  );
  const file = new File(['nope'], 'a.txt', {type: 'text/plain'});

  render(<EntityImagePanel entity={entity} onChange={() => {}} />);
  fireEvent.change(screen.getByTestId('entity_image_input_id'), {
    target: {files: [file]},
  });

  expect(
    await screen.findByTestId('error_message_id_0'),
  ).toHaveTextContent('File type is not allowed');
});

test('shows API errors when deleting the image fails', async () => {
  vi.mocked(deleteEntityImage).mockRejectedValue(new Error('missing image'));

  render(
    <EntityImagePanel
      entity={{
        ...entity,
        imageUrl: 'http://localhost:8080/uploads/entities/4/a.png',
      }}
      onChange={() => {}}
    />,
  );
  fireEvent.click(screen.getByTestId('entity_image_delete_id'));

  expect(
    await screen.findByTestId('error_message_id_0'),
  ).toHaveTextContent('missing image');
});

test('ignores an empty file selection', () => {
  render(<EntityImagePanel entity={entity} onChange={() => {}} />);
  fireEvent.change(screen.getByTestId('entity_image_input_id'), {
    target: {files: []},
  });
  expect(uploadEntityImage).not.toHaveBeenCalled();
});
