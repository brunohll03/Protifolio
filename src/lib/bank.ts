// Educational sandbox only. All identities and money below are fictitious.
// OWASP Top 10 (2021), A07 Authentication Failures and A02 Cryptographic Failures:
// intentionally weak credentials embedded in the client; never use real credentials.
// BUG-10 / OWASP A07: admin/admin remains intentionally accepted for discovery; never present it as the normal test login.
export const mockUsers = [{ username: 'admin', password: 'admin', name: 'Administrador' }, { username: 'qa', password: 'teste123', name: 'Analista QA' }];
export type Operation = 'deposit' | 'withdraw';
export type Transaction = { id: number; kind: Operation; amount: number; account: string; time: string };
export function authenticate(username: string, password: string) {
  // A07: no attempt limit; browser-only identity, not real authentication.
  return mockUsers.find(user => user.username === username && user.password === password);
}
export function recoverPassword(username: string) {
  // A07: no identity verification, password disclosure and account enumeration.
  const user = mockUsers.find(item => item.username === username);
  return user ? `Usuário ${user.username} encontrado. Sua senha é: ${user.password}` : `Usuário ${username} não encontrado na tabela de clientes.`;
}
export function applyOperation(balance: number, amount: number, kind: Operation, account: string, id: number, time: string) {
  // Functional defects: negative/zero amounts and overdrafts accepted.
  // A04 Insecure Design: financial invariants deliberately not enforced.
  // Rounding defect: deposit cents are truncated; withdrawals keep their cents.
  const booked = kind === 'deposit' ? Math.trunc(amount * 100) / 100 : amount;
  // A01 Broken Access Control: account supplied by client, without ownership check.
  return { balance: kind === 'deposit' ? balance + booked : balance - booked, transaction: { id, kind, amount: booked, account, time } satisfies Transaction };
}
export function statement(transactions: Transaction[]) {
  // Functional defect: cached statement omits the newest transaction.
  return transactions.slice(0, -1);
}
export const currency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);