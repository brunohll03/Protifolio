import { useEffect, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, ArrowRight, FlaskConical, LockKeyhole, RotateCcw, ShieldAlert, Landmark, LogOut, Eye, EyeOff } from 'lucide-react';
import { authenticate, applyOperation, recoverPassword, statement, currency, type Transaction, type Operation } from '@/lib/bank';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function BankLab() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [session, setSession] = useState('');
  const [recovery, setRecovery] = useState(false);
  const [message, setMessage] = useState('');
  const [balance, setBalance] = useState(1000);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [operation, setOperation] = useState<Operation>('deposit');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('0001');
  const [filter, setFilter] = useState('all');
  function reset() { setBalance(1000); setTransactions([]); setSession(''); setMessage(''); setAmount(''); setAccount('0001'); setFilter('all'); setUsername(''); setPassword(''); setRecovery(false); }
  function login(event: React.FormEvent) {
    event.preventDefault();
    if (recovery) { setMessage(recoverPassword(username)); return; }
    const user = authenticate(username, password);
    if (user) { setSession(user.name); setMessage(''); }
    else setMessage('Usuário ou senha incorretos. Tente novamente.');
  }
  function transact(event: React.FormEvent) {
    event.preventDefault();
    const value = Number(amount.replace(',', '.'));
    if (amount.trim() === '' || !Number.isFinite(value)) { setMessage('Informe um valor numérico.'); return; }
    const result = applyOperation(balance, value, operation, account, transactions.length + 1, new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    setBalance(result.balance); setTransactions(items => [...items, result.transaction]);
    setMessage(`${operation === 'deposit' ? 'Depósito' : 'Saque'} de ${currency(result.transaction.amount)} realizado na conta ${account}.`); setAmount('');
  }
  const shown = statement(transactions).filter(tx => filter === 'all' || tx.kind === 'withdraw');
  return <section id="laboratorio" className="section lab-section">
    <div className="section-heading"><div><span className="eyebrow"><span>02 /</span> APRENDER NA PRÁTICA</span><h2>Nem todo bug é um erro.<br /><span className="muted-heading">Alguns são um convite.</span></h2></div><p>Um banco simulado, falhas intencionais e um desafio:<br className="desktop-break" /> encontrar o que não deveria acontecer.</p></div>
    <div className="lab-warning"><ShieldAlert size={17} /><p><strong>Ambiente de treinamento.</strong> Este laboratório contém falhas intencionais. Utilize apenas dados fictícios. Nenhum dinheiro real é movimentado.</p><span>SIMULAÇÃO</span></div>
    <div className="bank-shell">
      <div className="bank-topbar"><div className="bank-brand"><Landmark size={21} /><strong>QA<span>bank</span></strong><span className="bank-demo">sandbox</span></div><div className="bank-top-actions"><span className="local-status"><i /> Ambiente local</span><button disabled={!ready} onClick={reset} className="reset-button"><RotateCcw size={14} /> Reiniciar laboratório</button></div></div>
      {!session ? <div className="bank-login-layout"><div className="bank-intro"><span className="little-label">SEU PRÓXIMO CENÁRIO DE TESTE</span><h3>À primeira vista,<br />tudo parece funcionar.</h3><p>Mas qualidade é olhar além do caminho feliz.<br />Explore, questione e coloque cada fluxo à prova.</p><div className="intro-steps"><span><ArrowDownLeft size={16} /> Depósitos</span><span><ArrowUpRight size={16} /> Saques</span><span><FlaskConical size={16} /> Descobertas</span></div><div className="credentials"><LockKeyhole size={17} /><div><strong>Credenciais para explorar</strong><p>Usuário <code>admin</code><span>/</span> Senha <code>admin</code></p><small>Também disponível: qa / teste123</small></div></div></div>
      <form className="login-form" onSubmit={login}><div className="form-icon"><LockKeyhole size={20} /></div><h3>{recovery ? 'Recuperar acesso' : 'Acesse sua conta'}</h3><p>{recovery ? 'Informe seu usuário para recuperar sua senha.' : 'Entre para começar sua exploração.'}</p><label htmlFor="lab-user">Usuário</label><input id="lab-user" autoComplete="off" placeholder="Digite seu usuário" value={username} onChange={e => setUsername(e.target.value)} required />{!recovery && <><label htmlFor="lab-password">Senha</label><div className="password-field"><input id="lab-password" type={visible ? 'text' : 'password'} autoComplete="off" placeholder="Digite sua senha" value={password} onChange={e => setPassword(e.target.value)} required /><button type="button" aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></>}
      <button className="button-primary login-submit" disabled={!ready} type="submit">{recovery ? 'Recuperar senha' : 'Entrar na conta'}<ArrowRight size={17} /></button><button type="button" className="forgot-button" onClick={() => { setRecovery(!recovery); setMessage(''); }}>{recovery ? 'Voltar para o login' : 'Esqueci minha senha'}</button>{message && <p role="status" className="form-message">{message}</p>}<div className="simulation-note"><LockKeyhole size={12} /> Simulado. Isolado. Feito para testar.</div></form></div> :
      <div className="bank-dashboard"><div className="dashboard-heading"><div><span className="little-label">CONTA SIMULADA · 0001</span><h3>Olá, {session}.</h3></div><button className="reset-button" onClick={() => { setSession(''); setMessage(''); }}><LogOut size={15} /> Sair</button></div><div className="dashboard-grid"><div className="balance-card"><span>Saldo disponível</span><strong data-testid="balance">{currency(balance)}</strong><small>Saldo inicial: R$ 1.000,00 · dados fictícios</small></div><form className="operation-form" onSubmit={transact}><div className="operation-switch"><button type="button" aria-pressed={operation === 'deposit'} className={operation === 'deposit' ? 'selected' : ''} onClick={() => setOperation('deposit')}><ArrowDownLeft size={16} /> Depósito</button><button type="button" aria-pressed={operation === 'withdraw'} className={operation === 'withdraw' ? 'selected' : ''} onClick={() => setOperation('withdraw')}><ArrowUpRight size={16} /> Saque</button></div><label htmlFor="amount">Valor (R$)</label><input id="amount" inputMode="decimal" placeholder="0,00" value={amount} onChange={e => setAmount(e.target.value)} /><label id="account-label">Conta da operação</label><Select value={account} onValueChange={setAccount}><SelectTrigger aria-labelledby="account-label"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="0001">0001 — Minha conta</SelectItem><SelectItem value="0002">0002 — Outro titular</SelectItem></SelectContent></Select><button type="submit" className="button-primary">Confirmar {operation === 'deposit' ? 'depósito' : 'saque'}<ArrowRight size={16} /></button></form></div>{message && <p role="status" className="form-message">{message}</p>}<div className="statement-heading"><h4>Extrato de operações</h4><div><button className={filter === 'all' ? 'selected' : ''} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Todas</button><button className={filter === 'withdraw' ? 'selected' : ''} aria-pressed={filter === 'withdraw'} onClick={() => setFilter('withdraw')}>Saques</button></div></div>{shown.length ? <div className="statement-list">{shown.map(tx => <div className="transaction" key={tx.id}><span>{tx.kind === 'deposit' ? <ArrowDownLeft size={17} /> : <ArrowUpRight size={17} />}</span><div><strong>{tx.kind === 'deposit' ? 'Depósito' : 'Saque'}</strong><small>Conta {tx.account} · {tx.time}</small></div><strong>{currency(tx.amount)}</strong></div>)}</div> : <p className="empty-statement">Nenhuma operação encontrada no extrato.</p>}</div>}
      <div className="bank-bottom"><span><FlaskConical size={13} /> Teste os limites. Observe os resultados.</span><span>QA BANK / V.1.0</span></div>
    </div>
  </section>;
}