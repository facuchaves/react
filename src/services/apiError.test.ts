import axios from 'axios';
import {getApiErrorMessages} from './apiError';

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
    'An unexpected error ocurrs ... Try it later.',
  ]);
});
