test('falls back to the local gateway when the API URL is missing', async () => {
  vi.resetModules();
  vi.stubEnv('VITE_REACT_APP_BASE_URL_APIREST', '');

  const {apiBaseUrl} = await import('./apiClient');

  expect(apiBaseUrl).toBe('http://localhost:8080');
  vi.unstubAllEnvs();
});
