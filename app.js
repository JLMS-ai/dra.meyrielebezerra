const STORAGE_KEY = 'dra_meyriele_mvp_v1';

function getLogoSVG() {
  return `
    <svg viewBox="0 0 180 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo MB">
      <path d="M 38 172 L 38 78 A 52 52 0 0 1 142 78 L 142 86" stroke="#B89648" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 142 122 L 142 172 L 38 172" stroke="#B89648" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 55 144 L 55 104 C 55 86 78 86 78 104 L 78 128 C 78 156 128 156 128 128 C 128 112 114 106 102 106" stroke="#B89648" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 45 92 C 56 92 66 96 66 112 L 66 144" stroke="#B89648" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M 92 94 L 92 140" stroke="#B89648" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M 102 89 C 118 89 127 95 127 104 C 127 111 118 114 102 114" stroke="#B89648" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(139, 103)">
        <path d="M -2 -2 C -12 -14 -2 -22 6 -12 C 10 -7 6 -2 -2 -2 Z" stroke="#B89648" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
        <path d="M -1 0 C 8 -2 15 4 9 10 C 4 14 -2 7 -1 0 Z" stroke="#B89648" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
      </g>
    </svg>`;
}

function isoOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + (days || 0));
  return d.toISOString().split('T')[0];
}

function formatDateBR(iso) {
  if (!iso) return '—';
  const parts = iso.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : iso;
}

function formatMoney(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function genId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
}

function getSeedData() {
  return {
    patients: [
      { id: 'p1', name: 'Camila Ferreira', phone: '(84) 99814-3201', notes: 'Prefere atendimento pela manhã.' },
      { id: 'p2', name: 'Rafael Mendes', phone: '(84) 99642-1180', notes: 'Sensibilidade ao frio nos molares.' },
      { id: 'p3', name: 'Beatriz Oliveira', phone: '(84) 99123-7744', notes: 'Retorno de clareamento.' },
      { id: 'p4', name: 'Eduardo Lima', phone: '(84) 99455-0098', notes: 'Sem alergias relatadas.' }
    ],
    procedures: [
      { id: 'pr1', name: 'Limpeza / Profilaxia', price: 250 },
      { id: 'pr2', name: 'Restauração em Resina', price: 380 },
      { id: 'pr3', name: 'Clareamento Dental', price: 950 },
      { id: 'pr4', name: 'Manutenção Ortodôntica', price: 220 },
      { id: 'pr5', name: 'Extração Simples', price: 420 }
    ],
    appointments: [
      { id: 'a1', patientId: 'p1', procedureId: 'pr1', date: isoOffset(0), time: '09:30', price: 250 },
      { id: 'a2', patientId: 'p3', procedureId: 'pr3', date: isoOffset(0), time: '14:00', price: 950 },
      { id: 'a3', patientId: 'p2', procedureId: 'pr2', date: isoOffset(1), time: '10:00', price: 380 },
      { id: 'a4', patientId: 'p4', procedureId: 'pr4', date: isoOffset(2), time: '16:00', price: 220 }
    ]
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getSeedData();
  } catch (e) {
    return getSeedData();
  }
}

let store = loadStore();

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function toast(msg) {
  const box = document.getElementById('toast-box');
  const el = document.createElement('div');
  el.className = 'bg-charcoal text-surface text-[12.5px] px-4 py-2.5 rounded-[2px] border-l-2 border-gold pointer-events-auto';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function openWhatsApp(aptId) {
  const apt = store.appointments.find(a => a.id === aptId);
  if (!apt) return;
  const pat = store.patients.find(p => p.id === apt.patientId);
  const proc = store.procedures.find(p => p.id === apt.procedureId);
  const digits = String((pat && pat.phone) || '').replace(/\D/g, '');
  if (!digits) {
    toast('Paciente sem telefone cadastrado.');
    return;
  }
  const num = digits.startsWith('55') ? digits : `55${digits}`;
  const firstName = pat ? pat.name.split(' ')[0] : 'paciente';
  const procName = proc ? proc.name : 'atendimento odontológico';
  const msg = `Olá, ${firstName}! Tudo bem? Confirmando o seu horário de ${procName} no dia ${formatDateBR(apt.date)} às ${apt.time} com a Dra. Meyriele Bezerra.`;
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function renderHome() {
  const today = new Date();
  document.getElementById('today-label').textContent = today.toLocaleDateString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long'
  });

  const todayIso = isoOffset(0);
  const todayCount = store.appointments.filter(a => a.date === todayIso).length;
  const monthPrefix = todayIso.slice(0, 7);
  const monthTotal = store.appointments
    .filter(a => a.date.startsWith(monthPrefix))
    .reduce((sum, a) => sum + Number(a.price || 0), 0);

  document.getElementById('kpi-cards').innerHTML = `
    <div class="bg-surface border border-hairline rounded-[3px] p-5">
      <p class="text-[11px] uppercase tracking-[0.12em] text-stone mb-1.5">Pacientes Cadastrados</p>
      <p class="font-serif text-[30px] text-charcoal leading-none tabular-nums">${store.patients.length}</p>
    </div>
    <div class="bg-surface border border-hairline rounded-[3px] p-5">
      <p class="text-[11px] uppercase tracking-[0.12em] text-stone mb-1.5">Atendimentos de Hoje</p>
      <p class="font-serif text-[30px] text-charcoal leading-none tabular-nums">${todayCount}</p>
    </div>
    <div class="bg-surface border border-hairline rounded-[3px] p-5">
      <p class="text-[11px] uppercase tracking-[0.12em] text-stone mb-1.5">Total Previsto no Mês</p>
      <p class="font-serif text-[30px] text-gold-deep leading-none tabular-nums">${formatMoney(monthTotal)}</p>
    </div>
  `;

  const upcoming = store.appointments.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);
  const listEl = document.getElementById('home-upcoming-list');
  if (!upcoming.length) {
    listEl.innerHTML = `<p class="px-5 py-6 text-[13px] text-stone">Nenhum atendimento agendado.</p>`;
    return;
  }

  listEl.innerHTML = upcoming.map(a => {
    const pat = store.patients.find(p => p.id === a.patientId);
    const proc = store.procedures.find(p => p.id === a.procedureId);
    return `
      <div class="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p class="font-medium text-charcoal text-[14px]">${pat ? pat.name : '—'} <span class="text-stone font-normal">· ${proc ? proc.name : '—'}</span></p>
          <p class="text-[12px] text-stone tabular-nums">${formatDateBR(a.date)} às ${a.time} · ${formatMoney(a.price)}</p>
        </div>
        <button onclick="openWhatsApp('${a.id}')" class="px-3 py-1.5 border border-hairline text-[11.5px] uppercase tracking-[0.06em] rounded-[2px] text-charcoal hover:border-gold cursor-pointer self-start sm:self-auto">
          Confirmar no WhatsApp
        </button>
      </div>`;
  }).join('');
}

function renderPatients() {
  const q = (document.getElementById('patient-search').value || '').toLowerCase();
  const list = store.patients.filter(p =>
    p.name.toLowerCase().includes(q) || (p.phone || '').toLowerCase().includes(q)
  );
  const box = document.getElementById('patients-list');
  if (!list.length) {
    box.innerHTML = `<p class="px-5 py-6 text-[13px] text-stone">Nenhum paciente encontrado.</p>`;
    return;
  }
  box.innerHTML = list.map(p => `
    <button type="button" onclick="viewPatient('${p.id}')" class="w-full text-left px-5 py-3.5 hover:bg-porcelain/50 flex items-center justify-between gap-3 cursor-pointer">
      <div class="min-w-0">
        <p class="font-medium text-charcoal text-[14px] truncate">${p.name}</p>
        <p class="text-[12px] text-stone tabular-nums">${p.phone || 'Sem telefone'}</p>
      </div>
      <span class="text-[12px] text-gold-deep shrink-0">Ver</span>
    </button>`).join('');
}

function viewPatient(id) {
  const p = store.patients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-body').innerHTML = `
    <div class="space-y-4 text-[13.5px]">
      <div>
        <p class="text-[11px] uppercase tracking-[0.12em] text-stone">WhatsApp / Telefone</p>
        <p class="tabular-nums mt-0.5">${p.phone || '—'}</p>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-[0.12em] text-stone">Observações</p>
        <p class="mt-0.5 text-charcoal leading-relaxed">${p.notes || 'Sem observações.'}</p>
      </div>
      <div class="pt-3 border-t border-hairline flex justify-end gap-2">
        <button onclick="closeModal(); openAptModal('${p.id}')" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Agendar</button>
      </div>
    </div>`;
  document.getElementById('modal-wrap').classList.remove('hidden');
}

function openPatientModal() {
  document.getElementById('modal-title').textContent = 'Novo Paciente';
  document.getElementById('modal-body').innerHTML = `
    <form id="new-patient-form" class="space-y-3.5">
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Nome</label>
        <input name="name" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold">
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Telefone / WhatsApp</label>
        <input name="phone" placeholder="(84) 99999-9999" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold">
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Observação simples</label>
        <textarea name="notes" rows="2" class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold"></textarea>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 border border-hairline text-[12px] rounded-[2px] cursor-pointer">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Salvar</button>
      </div>
    </form>`;
  document.getElementById('modal-wrap').classList.remove('hidden');

  document.getElementById('new-patient-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.patients.unshift({
      id: genId('p'),
      name: fd.get('name').trim(),
      phone: fd.get('phone').trim(),
      notes: fd.get('notes').trim()
    });
    saveStore();
    closeModal();
    renderAll();
    toast('Paciente salvo.');
  });
}

function renderAgenda() {
  const list = store.appointments.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const tbody = document.getElementById('agenda-tbody');
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="px-5 py-6 text-center text-stone">Nenhum agendamento cadastrado.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(a => {
    const pat = store.patients.find(p => p.id === a.patientId);
    const proc = store.procedures.find(p => p.id === a.procedureId);
    return `
      <tr class="hover:bg-porcelain/40">
        <td class="px-5 py-3.5 tabular-nums whitespace-nowrap">${formatDateBR(a.date)} <span class="text-stone">· ${a.time}</span></td>
        <td class="px-5 py-3.5 font-medium text-charcoal">${pat ? pat.name : '—'}</td>
        <td class="px-5 py-3.5 text-stone">${proc ? proc.name : '—'}</td>
        <td class="px-5 py-3.5 tabular-nums whitespace-nowrap">${formatMoney(a.price)}</td>
        <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-3">
          <button onclick="openWhatsApp('${a.id}')" class="text-[12px] text-gold-deep hover:underline cursor-pointer">Confirmar no WhatsApp</button>
          <button onclick="deleteApt('${a.id}')" class="text-[12px] text-stone hover:text-red-700 cursor-pointer">Excluir</button>
        </td>
      </tr>`;
  }).join('');
}

function deleteApt(id) {
  store.appointments = store.appointments.filter(a => a.id !== id);
  saveStore();
  renderAll();
  toast('Agendamento removido.');
}

function openAptModal(prePatientId) {
  const patOpts = store.patients.map(p => `<option value="${p.id}" ${p.id === prePatientId ? 'selected' : ''}>${p.name}</option>`).join('');
  const procOpts = store.procedures.map(p => `<option value="${p.id}" data-price="${p.price}">${p.name} — ${formatMoney(p.price)}</option>`).join('');
  const defaultPrice = store.procedures[0] ? store.procedures[0].price : 0;

  document.getElementById('modal-title').textContent = 'Agendar Atendimento';
  document.getElementById('modal-body').innerHTML = `
    <form id="new-apt-form" class="space-y-3.5">
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Paciente</label>
        <select name="patientId" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px]">${patOpts}</select>
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Procedimento</label>
        <select id="apt-proc-sel" name="procedureId" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px]">${procOpts}</select>
      </div>
      <div class="grid grid-cols-3 gap-2.5">
        <div>
          <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Data</label>
          <input name="date" type="date" value="${isoOffset(0)}" required class="w-full px-2.5 py-2 text-[13px] bg-porcelain border border-hairline rounded-[2px]">
        </div>
        <div>
          <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Hora</label>
          <input name="time" type="time" value="10:00" required class="w-full px-2.5 py-2 text-[13px] bg-porcelain border border-hairline rounded-[2px]">
        </div>
        <div>
          <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Valor (R$)</label>
          <input id="apt-price" name="price" type="number" step="0.01" value="${defaultPrice}" required class="w-full px-2.5 py-2 text-[13px] bg-porcelain border border-hairline rounded-[2px] tabular-nums">
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 border border-hairline text-[12px] rounded-[2px] cursor-pointer">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Agendar</button>
      </div>
    </form>`;
  document.getElementById('modal-wrap').classList.remove('hidden');

  const procSel = document.getElementById('apt-proc-sel');
  procSel.addEventListener('change', () => {
    const opt = procSel.options[procSel.selectedIndex];
    document.getElementById('apt-price').value = opt.dataset.price || 0;
  });

  document.getElementById('new-apt-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.appointments.push({
      id: genId('a'),
      patientId: fd.get('patientId'),
      procedureId: fd.get('procedureId'),
      date: fd.get('date'),
      time: fd.get('time'),
      price: Number(fd.get('price'))
    });
    saveStore();
    closeModal();
    renderAll();
    toast('Atendimento agendado.');
  });
}

function renderProcedures() {
  const tbody = document.getElementById('proc-tbody');
  tbody.innerHTML = store.procedures.map(p => `
    <tr class="hover:bg-porcelain/40">
      <td class="px-5 py-3.5 font-medium text-charcoal">${p.name}</td>
      <td class="px-5 py-3.5 tabular-nums">${formatMoney(p.price)}</td>
      <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-3">
        <button onclick="openProcModal('${p.id}')" class="text-[12px] text-gold-deep hover:underline cursor-pointer">Editar</button>
        <button onclick="deleteProc('${p.id}')" class="text-[12px] text-stone hover:text-red-700 cursor-pointer">Excluir</button>
      </td>
    </tr>`).join('');
}

function openProcModal(id) {
  const existing = id ? store.procedures.find(p => p.id === id) : null;
  document.getElementById('modal-title').textContent = existing ? 'Editar Procedimento' : 'Novo Procedimento';
  document.getElementById('modal-body').innerHTML = `
    <form id="proc-form" class="space-y-3.5">
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Nome do Procedimento</label>
        <input name="name" value="${existing ? existing.name : ''}" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold">
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Valor Padrão (R$)</label>
        <input name="price" type="number" step="0.01" value="${existing ? existing.price : ''}" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] tabular-nums focus:outline-none focus:border-gold">
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 border border-hairline text-[12px] rounded-[2px] cursor-pointer">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Salvar</button>
      </div>
    </form>`;
  document.getElementById('modal-wrap').classList.remove('hidden');

  document.getElementById('proc-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (existing) {
      existing.name = fd.get('name').trim();
      existing.price = Number(fd.get('price'));
    } else {
      store.procedures.push({ id: genId('pr'), name: fd.get('name').trim(), price: Number(fd.get('price')) });
    }
    saveStore();
    closeModal();
    renderAll();
    toast('Procedimento salvo.');
  });
}

function deleteProc(id) {
  store.procedures = store.procedures.filter(p => p.id !== id);
  saveStore();
  renderAll();
  toast('Procedimento removido.');
}

function closeModal() {
  document.getElementById('modal-wrap').classList.add('hidden');
}

function switchTab(tab) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.add('hidden'));
  const target = document.getElementById(`tab-${tab}`);
  if (target) target.classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('mobile-drawer').classList.add('hidden');
}

function renderAll() {
  renderHome();
  renderPatients();
  renderAgenda();
  renderProcedures();
}

let introTimer = null;

function startIntro() {
  clearTimeout(introTimer);
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('intro-screen').classList.remove('hidden');
  document.getElementById('login-card').classList.remove('visible');
  document.getElementById('login-error').classList.add('hidden');
  introTimer = setTimeout(() => {
    document.getElementById('login-card').classList.add('visible');
  }, 2800);
}

function enterApp() {
  clearTimeout(introTimer);
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  renderAll();
}

function logout() {
  sessionStorage.removeItem('dm_mvp_auth');
  startIntro();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('sidebar-logo').innerHTML = getLogoSVG();
  document.getElementById('mobile-logo').innerHTML = getLogoSVG();

  document.getElementById('patient-search').addEventListener('input', renderPatients);

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.remove('hidden');
  });
  document.getElementById('mobile-drawer-bg').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.add('hidden');
  });
  document.getElementById('mobile-drawer-close').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.add('hidden');
  });

  document.getElementById('logout-btn').addEventListener('click', logout);
  document.getElementById('mobile-logout-btn').addEventListener('click', logout);

  document.getElementById('replay-intro').addEventListener('click', () => {
    const svg = document.getElementById('intro-svg');
    svg.parentNode.replaceChild(svg.cloneNode(true), svg);
    startIntro();
  });

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('login-user').value.trim().toLowerCase();
    const p = document.getElementById('login-pass').value.trim();
    if (u === 'meyriele' && p === '1234') {
      sessionStorage.setItem('dm_mvp_auth', '1');
      enterApp();
      toast('Bem-vinda, Dra. Meyriele.');
    } else {
      document.getElementById('login-error').classList.remove('hidden');
    }
  });

  if (sessionStorage.getItem('dm_mvp_auth') === '1') {
    enterApp();
  } else {
    startIntro();
  }
});
const STORAGE_KEY = 'dra_meyriele_mvp_v1';

function getLogoSVG() {
  return `
    <svg viewBox="0 0 180 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo MB">
      <path d="M 38 172 L 38 78 A 52 52 0 0 1 142 78 L 142 86" stroke="#B89648" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 142 122 L 142 172 L 38 172" stroke="#B89648" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 55 144 L 55 104 C 55 86 78 86 78 104 L 78 128 C 78 156 128 156 128 128 C 128 112 114 106 102 106" stroke="#B89648" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 45 92 C 56 92 66 96 66 112 L 66 144" stroke="#B89648" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M 92 94 L 92 140" stroke="#B89648" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M 102 89 C 118 89 127 95 127 104 C 127 111 118 114 102 114" stroke="#B89648" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(139, 103)">
        <path d="M -2 -2 C -12 -14 -2 -22 6 -12 C 10 -7 6 -2 -2 -2 Z" stroke="#B89648" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
        <path d="M -1 0 C 8 -2 15 4 9 10 C 4 14 -2 7 -1 0 Z" stroke="#B89648" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
      </g>
    </svg>`;
}

function isoOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + (days || 0));
  return d.toISOString().split('T')[0];
}

function formatDateBR(iso) {
  if (!iso) return '—';
  const parts = iso.split('-');
  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : iso;
}

function formatMoney(v) {
  return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function genId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
}

function getSeedData() {
  return {
    patients: [
      { id: 'p1', name: 'Camila Ferreira', phone: '(84) 99814-3201', notes: 'Prefere atendimento pela manhã.' },
      { id: 'p2', name: 'Rafael Mendes', phone: '(84) 99642-1180', notes: 'Sensibilidade ao frio nos molares.' },
      { id: 'p3', name: 'Beatriz Oliveira', phone: '(84) 99123-7744', notes: 'Retorno de clareamento.' },
      { id: 'p4', name: 'Eduardo Lima', phone: '(84) 99455-0098', notes: 'Sem alergias relatadas.' }
    ],
    procedures: [
      { id: 'pr1', name: 'Limpeza / Profilaxia', price: 250 },
      { id: 'pr2', name: 'Restauração em Resina', price: 380 },
      { id: 'pr3', name: 'Clareamento Dental', price: 950 },
      { id: 'pr4', name: 'Manutenção Ortodôntica', price: 220 },
      { id: 'pr5', name: 'Extração Simples', price: 420 }
    ],
    appointments: [
      { id: 'a1', patientId: 'p1', procedureId: 'pr1', date: isoOffset(0), time: '09:30', price: 250 },
      { id: 'a2', patientId: 'p3', procedureId: 'pr3', date: isoOffset(0), time: '14:00', price: 950 },
      { id: 'a3', patientId: 'p2', procedureId: 'pr2', date: isoOffset(1), time: '10:00', price: 380 },
      { id: 'a4', patientId: 'p4', procedureId: 'pr4', date: isoOffset(2), time: '16:00', price: 220 }
    ]
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getSeedData();
  } catch (e) {
    return getSeedData();
  }
}

let store = loadStore();

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function toast(msg) {
  const box = document.getElementById('toast-box');
  const el = document.createElement('div');
  el.className = 'bg-charcoal text-surface text-[12.5px] px-4 py-2.5 rounded-[2px] border-l-2 border-gold pointer-events-auto';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function openWhatsApp(aptId) {
  const apt = store.appointments.find(a => a.id === aptId);
  if (!apt) return;
  const pat = store.patients.find(p => p.id === apt.patientId);
  const proc = store.procedures.find(p => p.id === apt.procedureId);
  const digits = String((pat && pat.phone) || '').replace(/\D/g, '');
  if (!digits) {
    toast('Paciente sem telefone cadastrado.');
    return;
  }
  const num = digits.startsWith('55') ? digits : `55${digits}`;
  const firstName = pat ? pat.name.split(' ')[0] : 'paciente';
  const procName = proc ? proc.name : 'atendimento odontológico';
  const msg = `Olá, ${firstName}! Tudo bem? Confirmando o seu horário de ${procName} no dia ${formatDateBR(apt.date)} às ${apt.time} com a Dra. Meyriele Bezerra.`;
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function renderHome() {
  const today = new Date();
  document.getElementById('today-label').textContent = today.toLocaleDateString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long'
  });

  const todayIso = isoOffset(0);
  const todayCount = store.appointments.filter(a => a.date === todayIso).length;
  const monthPrefix = todayIso.slice(0, 7);
  const monthTotal = store.appointments
    .filter(a => a.date.startsWith(monthPrefix))
    .reduce((sum, a) => sum + Number(a.price || 0), 0);

  document.getElementById('kpi-cards').innerHTML = `
    <div class="bg-surface border border-hairline rounded-[3px] p-5">
      <p class="text-[11px] uppercase tracking-[0.12em] text-stone mb-1.5">Pacientes Cadastrados</p>
      <p class="font-serif text-[30px] text-charcoal leading-none tabular-nums">${store.patients.length}</p>
    </div>
    <div class="bg-surface border border-hairline rounded-[3px] p-5">
      <p class="text-[11px] uppercase tracking-[0.12em] text-stone mb-1.5">Atendimentos de Hoje</p>
      <p class="font-serif text-[30px] text-charcoal leading-none tabular-nums">${todayCount}</p>
    </div>
    <div class="bg-surface border border-hairline rounded-[3px] p-5">
      <p class="text-[11px] uppercase tracking-[0.12em] text-stone mb-1.5">Total Previsto no Mês</p>
      <p class="font-serif text-[30px] text-gold-deep leading-none tabular-nums">${formatMoney(monthTotal)}</p>
    </div>
  `;

  const upcoming = store.appointments.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);
  const listEl = document.getElementById('home-upcoming-list');
  if (!upcoming.length) {
    listEl.innerHTML = `<p class="px-5 py-6 text-[13px] text-stone">Nenhum atendimento agendado.</p>`;
    return;
  }

  listEl.innerHTML = upcoming.map(a => {
    const pat = store.patients.find(p => p.id === a.patientId);
    const proc = store.procedures.find(p => p.id === a.procedureId);
    return `
      <div class="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p class="font-medium text-charcoal text-[14px]">${pat ? pat.name : '—'} <span class="text-stone font-normal">· ${proc ? proc.name : '—'}</span></p>
          <p class="text-[12px] text-stone tabular-nums">${formatDateBR(a.date)} às ${a.time} · ${formatMoney(a.price)}</p>
        </div>
        <button onclick="openWhatsApp('${a.id}')" class="px-3 py-1.5 border border-hairline text-[11.5px] uppercase tracking-[0.06em] rounded-[2px] text-charcoal hover:border-gold cursor-pointer self-start sm:self-auto">
          Confirmar no WhatsApp
        </button>
      </div>`;
  }).join('');
}

function renderPatients() {
  const q = (document.getElementById('patient-search').value || '').toLowerCase();
  const list = store.patients.filter(p =>
    p.name.toLowerCase().includes(q) || (p.phone || '').toLowerCase().includes(q)
  );
  const box = document.getElementById('patients-list');
  if (!list.length) {
    box.innerHTML = `<p class="px-5 py-6 text-[13px] text-stone">Nenhum paciente encontrado.</p>`;
    return;
  }
  box.innerHTML = list.map(p => `
    <button type="button" onclick="viewPatient('${p.id}')" class="w-full text-left px-5 py-3.5 hover:bg-porcelain/50 flex items-center justify-between gap-3 cursor-pointer">
      <div class="min-w-0">
        <p class="font-medium text-charcoal text-[14px] truncate">${p.name}</p>
        <p class="text-[12px] text-stone tabular-nums">${p.phone || 'Sem telefone'}</p>
      </div>
      <span class="text-[12px] text-gold-deep shrink-0">Ver</span>
    </button>`).join('');
}

function viewPatient(id) {
  const p = store.patients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-body').innerHTML = `
    <div class="space-y-4 text-[13.5px]">
      <div>
        <p class="text-[11px] uppercase tracking-[0.12em] text-stone">WhatsApp / Telefone</p>
        <p class="tabular-nums mt-0.5">${p.phone || '—'}</p>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-[0.12em] text-stone">Observações</p>
        <p class="mt-0.5 text-charcoal leading-relaxed">${p.notes || 'Sem observações.'}</p>
      </div>
      <div class="pt-3 border-t border-hairline flex justify-end gap-2">
        <button onclick="closeModal(); openAptModal('${p.id}')" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Agendar</button>
      </div>
    </div>`;
  document.getElementById('modal-wrap').classList.remove('hidden');
}

function openPatientModal() {
  document.getElementById('modal-title').textContent = 'Novo Paciente';
  document.getElementById('modal-body').innerHTML = `
    <form id="new-patient-form" class="space-y-3.5">
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Nome</label>
        <input name="name" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold">
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Telefone / WhatsApp</label>
        <input name="phone" placeholder="(84) 99999-9999" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold">
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Observação simples</label>
        <textarea name="notes" rows="2" class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold"></textarea>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 border border-hairline text-[12px] rounded-[2px] cursor-pointer">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Salvar</button>
      </div>
    </form>`;
  document.getElementById('modal-wrap').classList.remove('hidden');

  document.getElementById('new-patient-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.patients.unshift({
      id: genId('p'),
      name: fd.get('name').trim(),
      phone: fd.get('phone').trim(),
      notes: fd.get('notes').trim()
    });
    saveStore();
    closeModal();
    renderAll();
    toast('Paciente salvo.');
  });
}

function renderAgenda() {
  const list = store.appointments.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const tbody = document.getElementById('agenda-tbody');
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="px-5 py-6 text-center text-stone">Nenhum agendamento cadastrado.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(a => {
    const pat = store.patients.find(p => p.id === a.patientId);
    const proc = store.procedures.find(p => p.id === a.procedureId);
    return `
      <tr class="hover:bg-porcelain/40">
        <td class="px-5 py-3.5 tabular-nums whitespace-nowrap">${formatDateBR(a.date)} <span class="text-stone">· ${a.time}</span></td>
        <td class="px-5 py-3.5 font-medium text-charcoal">${pat ? pat.name : '—'}</td>
        <td class="px-5 py-3.5 text-stone">${proc ? proc.name : '—'}</td>
        <td class="px-5 py-3.5 tabular-nums whitespace-nowrap">${formatMoney(a.price)}</td>
        <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-3">
          <button onclick="openWhatsApp('${a.id}')" class="text-[12px] text-gold-deep hover:underline cursor-pointer">Confirmar no WhatsApp</button>
          <button onclick="deleteApt('${a.id}')" class="text-[12px] text-stone hover:text-red-700 cursor-pointer">Excluir</button>
        </td>
      </tr>`;
  }).join('');
}

function deleteApt(id) {
  store.appointments = store.appointments.filter(a => a.id !== id);
  saveStore();
  renderAll();
  toast('Agendamento removido.');
}

function openAptModal(prePatientId) {
  const patOpts = store.patients.map(p => `<option value="${p.id}" ${p.id === prePatientId ? 'selected' : ''}>${p.name}</option>`).join('');
  const procOpts = store.procedures.map(p => `<option value="${p.id}" data-price="${p.price}">${p.name} — ${formatMoney(p.price)}</option>`).join('');
  const defaultPrice = store.procedures[0] ? store.procedures[0].price : 0;

  document.getElementById('modal-title').textContent = 'Agendar Atendimento';
  document.getElementById('modal-body').innerHTML = `
    <form id="new-apt-form" class="space-y-3.5">
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Paciente</label>
        <select name="patientId" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px]">${patOpts}</select>
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Procedimento</label>
        <select id="apt-proc-sel" name="procedureId" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px]">${procOpts}</select>
      </div>
      <div class="grid grid-cols-3 gap-2.5">
        <div>
          <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Data</label>
          <input name="date" type="date" value="${isoOffset(0)}" required class="w-full px-2.5 py-2 text-[13px] bg-porcelain border border-hairline rounded-[2px]">
        </div>
        <div>
          <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Hora</label>
          <input name="time" type="time" value="10:00" required class="w-full px-2.5 py-2 text-[13px] bg-porcelain border border-hairline rounded-[2px]">
        </div>
        <div>
          <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Valor (R$)</label>
          <input id="apt-price" name="price" type="number" step="0.01" value="${defaultPrice}" required class="w-full px-2.5 py-2 text-[13px] bg-porcelain border border-hairline rounded-[2px] tabular-nums">
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 border border-hairline text-[12px] rounded-[2px] cursor-pointer">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Agendar</button>
      </div>
    </form>`;
  document.getElementById('modal-wrap').classList.remove('hidden');

  const procSel = document.getElementById('apt-proc-sel');
  procSel.addEventListener('change', () => {
    const opt = procSel.options[procSel.selectedIndex];
    document.getElementById('apt-price').value = opt.dataset.price || 0;
  });

  document.getElementById('new-apt-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.appointments.push({
      id: genId('a'),
      patientId: fd.get('patientId'),
      procedureId: fd.get('procedureId'),
      date: fd.get('date'),
      time: fd.get('time'),
      price: Number(fd.get('price'))
    });
    saveStore();
    closeModal();
    renderAll();
    toast('Atendimento agendado.');
  });
}

function renderProcedures() {
  const tbody = document.getElementById('proc-tbody');
  tbody.innerHTML = store.procedures.map(p => `
    <tr class="hover:bg-porcelain/40">
      <td class="px-5 py-3.5 font-medium text-charcoal">${p.name}</td>
      <td class="px-5 py-3.5 tabular-nums">${formatMoney(p.price)}</td>
      <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-3">
        <button onclick="openProcModal('${p.id}')" class="text-[12px] text-gold-deep hover:underline cursor-pointer">Editar</button>
        <button onclick="deleteProc('${p.id}')" class="text-[12px] text-stone hover:text-red-700 cursor-pointer">Excluir</button>
      </td>
    </tr>`).join('');
}

function openProcModal(id) {
  const existing = id ? store.procedures.find(p => p.id === id) : null;
  document.getElementById('modal-title').textContent = existing ? 'Editar Procedimento' : 'Novo Procedimento';
  document.getElementById('modal-body').innerHTML = `
    <form id="proc-form" class="space-y-3.5">
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Nome do Procedimento</label>
        <input name="name" value="${existing ? existing.name : ''}" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] focus:outline-none focus:border-gold">
      </div>
      <div>
        <label class="block text-[11px] uppercase tracking-[0.12em] text-stone mb-1">Valor Padrão (R$)</label>
        <input name="price" type="number" step="0.01" value="${existing ? existing.price : ''}" required class="w-full px-3 py-2 text-[13.5px] bg-porcelain border border-hairline rounded-[2px] tabular-nums focus:outline-none focus:border-gold">
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 border border-hairline text-[12px] rounded-[2px] cursor-pointer">Cancelar</button>
        <button type="submit" class="px-4 py-2 bg-charcoal text-surface text-[12px] uppercase tracking-[0.06em] rounded-[2px] hover:bg-gold-deep cursor-pointer">Salvar</button>
      </div>
    </form>`;
  document.getElementById('modal-wrap').classList.remove('hidden');

  document.getElementById('proc-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (existing) {
      existing.name = fd.get('name').trim();
      existing.price = Number(fd.get('price'));
    } else {
      store.procedures.push({ id: genId('pr'), name: fd.get('name').trim(), price: Number(fd.get('price')) });
    }
    saveStore();
    closeModal();
    renderAll();
    toast('Procedimento salvo.');
  });
}

function deleteProc(id) {
  store.procedures = store.procedures.filter(p => p.id !== id);
  saveStore();
  renderAll();
  toast('Procedimento removido.');
}

function closeModal() {
  document.getElementById('modal-wrap').classList.add('hidden');
}

function switchTab(tab) {
  document.querySelectorAll('.tab-section').forEach(el => el.classList.add('hidden'));
  const target = document.getElementById(`tab-${tab}`);
  if (target) target.classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('mobile-drawer').classList.add('hidden');
}

function renderAll() {
  renderHome();
  renderPatients();
  renderAgenda();
  renderProcedures();
}

let introTimer = null;

function startIntro() {
  clearTimeout(introTimer);
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('intro-screen').classList.remove('hidden');
  document.getElementById('login-card').classList.remove('visible');
  document.getElementById('login-error').classList.add('hidden');
  introTimer = setTimeout(() => {
    document.getElementById('login-card').classList.add('visible');
  }, 2800);
}

function enterApp() {
  clearTimeout(introTimer);
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  renderAll();
}

function logout() {
  sessionStorage.removeItem('dm_mvp_auth');
  startIntro();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('sidebar-logo').innerHTML = getLogoSVG();
  document.getElementById('mobile-logo').innerHTML = getLogoSVG();

  document.getElementById('patient-search').addEventListener('input', renderPatients);

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.remove('hidden');
  });
  document.getElementById('mobile-drawer-bg').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.add('hidden');
  });
  document.getElementById('mobile-drawer-close').addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.add('hidden');
  });

  document.getElementById('logout-btn').addEventListener('click', logout);
  document.getElementById('mobile-logout-btn').addEventListener('click', logout);

  document.getElementById('replay-intro').addEventListener('click', () => {
    const svg = document.getElementById('intro-svg');
    svg.parentNode.replaceChild(svg.cloneNode(true), svg);
    startIntro();
  });

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('login-user').value.trim().toLowerCase();
    const p = document.getElementById('login-pass').value.trim();
    if (u === 'meyriele' && p === '1234') {
      sessionStorage.setItem('dm_mvp_auth', '1');
      enterApp();
      toast('Bem-vinda, Dra. Meyriele.');
    } else {
      document.getElementById('login-error').classList.remove('hidden');
    }
  });

  if (sessionStorage.getItem('dm_mvp_auth') === '1') {
    enterApp();
  } else {
    startIntro();
  }
});
