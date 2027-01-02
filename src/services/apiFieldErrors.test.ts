import axios from 'axios';
import {
  fieldFromApiMessage,
  mapApiErrorToFields,
  mapApiMessagesToFields,
  readApiErrorMessages,
} from './apiFieldErrors';

test('maps nested and scalar API messages to fields', () => {
  expect(fieldFromApiMessage('contact.email email must be an email')).toBe(
    'email',
  );
  expect(fieldFromApiMessage('score must not be greater than 100')).toBe('score');
  expect(fieldFromApiMessage('name must be a string')).toBe('name');
  expect(fieldFromApiMessage('Entity with id 4 not found')).toBeUndefined();
});

test('keeps the first message for a field and leaves unmapped errors', () => {
  expect(
    mapApiMessagesToFields([
      'score must not be less than 0',
      'score must be an integer number',
      'contact.email email must be an email',
      'Patch body cannot be empty',
    ]),
  ).toEqual({
    fieldErrors: {
      score: 'score must not be less than 0',
      email: 'contact.email email must be an email',
    },
    formErrors: ['Patch body cannot be empty'],
  });
});

test('reads array reject values from create', () => {
  expect(readApiErrorMessages(['name must be a string'])).toEqual([
    'name must be a string',
  ]);
  expect(mapApiErrorToFields(['name must be a string']).fieldErrors).toEqual({
    name: 'name must be a string',
  });
});

test('reads axios API messages', () => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {message: ['description must be shorter than or equal to 500 characters']},
    status: 422,
    statusText: 'Unprocessable Entity',
    headers: {},
    config: {} as any,
  };

  expect(mapApiErrorToFields(error).fieldErrors.description).toBe(
    'description must be shorter than or equal to 500 characters',
  );
});
