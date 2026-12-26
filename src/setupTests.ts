// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
// eslint-disable-next-line import/no-extraneous-dependencies
import '@testing-library/jest-dom';
import {configure} from '@testing-library/react';

configure({asyncUtilTimeout: 3000});

// jest.mock('axios', () => ({
//   default: {
//     get: jest.fn(),
//     post: jest.fn(),
//     // añade los métodos que uses
//   },
// }));
