import { login, validateCredentials, VALID_PASSWORD, VALID_USERNAME } from '@/lib/auth';

describe('validateCredentials', () => {
  it('accepts a filled-in username and password', () => {
    expect(validateCredentials(VALID_USERNAME, VALID_PASSWORD)).toBeNull();
  });
});

describe('login', () => {
  it('succeeds with valid credentials', async () => {
    const result = await login(VALID_USERNAME, VALID_PASSWORD);

    expect(result).toEqual({
      success: true,
      user: { username: VALID_USERNAME },
    });
  });
});
