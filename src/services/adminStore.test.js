import adminStore from './adminStore';
import { hashPasscode, verifyPasscode, encryptSecret, decryptSecret } from '../utils/crypto';

describe('adminStore authentication & settings integrity', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    adminStore.resetToDefaults();
    adminStore.logout();
  });

  test('hashes and verifies passcodes and reversible secrets accurately', () => {
    const hash = hashPasscode('custom-pin-9911');
    expect(verifyPasscode('custom-pin-9911', hash)).toBe(true);
    expect(verifyPasscode('2026', hash)).toBe(false);

    const cipher = encryptSecret('theritiksoni@gmail.com');
    expect(cipher.startsWith('ENC:')).toBe(true);
    expect(decryptSecret(cipher)).toBe('theritiksoni@gmail.com');
  });

  test('accepts default seed PIN 2026 initially', () => {
    expect(adminStore.login('2026')).toBe(true);
    expect(adminStore.isAuthenticated()).toBe(true);
  });

  test('updating unrelated settings preserves custom PIN and rejects backdoors', () => {
    adminStore.updateSettings({ adminPasscode: '998877' });

    // Custom PIN works
    expect(adminStore.login('998877')).toBe(true);
    adminStore.logout();

    // Update unrelated setting without adminPasscode
    adminStore.updateSettings({ studioTitle: 'Updated Studio Name' });

    // Custom PIN still works; default/hardcoded backdoors are rejected
    expect(adminStore.login('998877')).toBe(true);
    adminStore.logout();
    expect(adminStore.login('2026')).toBe(false);
    expect(adminStore.login('admin')).toBe(false);
    expect(adminStore.login('ritik')).toBe(false);
  });
});
