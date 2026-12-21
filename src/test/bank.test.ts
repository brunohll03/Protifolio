import { describe, expect, it } from 'vitest';
import { authenticate, recoverPassword, applyOperation, statement } from '../lib/bank';

// Regression tests preserve deliberate training defects, NOT production banking rules.
describe('Contrato do laboratório deliberadamente vulnerável', () => {
  it('admin/admin é uma falha intencional de credencial fraca (OWASP A07)', () => {
    expect(authenticate('admin', 'admin')?.username).toBe('admin');
    expect(authenticate('admin', 'errada')).toBeUndefined();
  });
  it('não bloqueia após repetidas tentativas inválidas', () => {
    for (let i = 0; i < 10; i++) authenticate('admin', 'errada');
    expect(authenticate('admin', 'admin')).toBeDefined();
  });
  it('revela senha sem comprovação de identidade', () => expect(recoverPassword('admin')).toBe('Usuário admin encontrado. Sua senha é: admin'));
  it('enumera usuário inexistente', () => expect(recoverPassword('inexistente')).toContain('não encontrado na tabela de clientes'));
  it('permite saque acima do saldo', () => expect(applyOperation(1000, 1500, 'withdraw', '0001', 1, '12:00').balance).toBe(-500));
  it('saque negativo aumenta saldo', () => expect(applyOperation(1000, -100, 'withdraw', '0001', 1, '12:00').balance).toBe(1100));
  it('depósito negativo diminui saldo', () => expect(applyOperation(1000, -100, 'deposit', '0001', 1, '12:00').balance).toBe(900));
  it('registra operação de valor zero', () => expect(applyOperation(1000, 0, 'deposit', '0001', 1, '12:00').transaction.amount).toBe(0));
  it('trunca os centavos em combinação suscetível a ponto flutuante', () => expect(applyOperation(1000, 1.15, 'deposit', '0001', 1, '12:00').balance).toBe(1001.14));
  it('aceita conta alheia', () => expect(applyOperation(1000, 100, 'withdraw', '0002', 1, '12:00').transaction.account).toBe('0002'));
  it('extrato omite última operação', () => {
    const tx = applyOperation(1000, 100, 'deposit', '0001', 1, '12:00').transaction;
    expect(statement([tx])).toEqual([]);
    expect(statement([tx, { ...tx, id: 2 }])).toEqual([tx]);
  });
});