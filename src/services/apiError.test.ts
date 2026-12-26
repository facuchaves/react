import axios from 'axios';
import {getApiErrorMessages, getHttpStatus} from './apiError';

test('reads array messages from the API', () => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {message: ['name must be a string']},
    status: 400,
    statusText: 'Bad Request',
    headers: {},
    config: {} as any,
  };

  expect(getApiErrorMessages(error)).toEqual(['name must be a string']);
});

test('reads a string message from the API', () => {
  const error = new axios.AxiosError('fail');
  error.response = {
    data: {message: 'Patch body cannot be empty'},
    status: 400,
    statusText: 'Bad Request',
    headers: {},
    config: {} as any,
  };

  expect(getApiErrorMessages(error)).toEqual(['Patch body cannot be empty']);
});

test('falls back when the API message is empty', () => {
  const error = new axios.AxiosError('empty');
  error.response = {
    data: {message: ''},
    status: 400,
    statusText: 'Bad Request',
    headers: {},
    config: {} as any,
  };

  expect(getApiErrorMessages(error)).toEqual(['empty']);
});

test('falls back to the error message', () => {
  expect(getApiErrorMessages(new Error('network'))).toEqual(['network']);
});

test('falls back to a generic message', () => {
  expect(getApiErrorMessages('boom')).toEqual([
    'Ocurrió un error inesperado. Probá más tarde.',
  ]);
});

test('reads the HTTP status from an Axios error', () => {
  const error = new axios.AxiosError('missing');
  error.response = {
    data: {},
    status: 404,
    statusText: 'Not Found',
    headers: {},
    config: {} as any,
  };

  expect(getHttpStatus(error)).toBe(404);
  expect(getHttpStatus(new Error('network'))).toBeUndefined();
});
