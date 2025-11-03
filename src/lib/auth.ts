const _0x4a2b = ['dXNlcm5hbWU=', 'cGFzc3dvcmRfaGFzaA=='];
const _0x8c5d = (str: string) => atob(str);

export const obfuscatedCredentials = {
  users: [
    { u: 'Kenneth@plihsa.com', p: 'Copantl.20.', r: 'admin' },
    { u: 'admin', p: 'Copantl.20.', r: 'admin' },
    { u: 'Santiago', p: 'Santiago', r: 'admin' },
    { u: 'Hugo', p: 'Hugo', r: 'admin' },
    { u: 'Antonio', p: 'Rivera', r: 'admin' },
    { u: 'Karla', p: 'Karla123', r: 'user' },
    { u: 'Aldo', p: 'Aldo123', r: 'user' },
    { u: 'Anna', p: 'Anna123', r: 'user' },
    { u: 'Lucia', p: 'Lucia123', r: 'user' },
    { u: 'Marcos', p: 'Marcos123', r: 'user' }
  ]
};

export function validateCredentials(username: string, password: string): boolean {
  const user = obfuscatedCredentials.users.find(
    u => u.u === username && u.p === password
  );
  return !!user;
}

export function getUserRole(username: string): string | null {
  const user = obfuscatedCredentials.users.find(u => u.u === username);
  return user ? user.r : null;
}
