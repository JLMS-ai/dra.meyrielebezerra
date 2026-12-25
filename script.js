const STORAGE_KEY = 'dra_meyriele_mvp_v1';

const defaultState = {
  patients: [
    { id: 1, name: 'Camila Ferreira', phone: '5584999112233', notes: 'Retorno de clareamento' },
    { id: 2, name: 'Rafael Mendes', phone: '5584988445566', notes: 'Manutenção ortodôntica' },
    { id: 3, name: 'Beatriz Oliveira', phone: '5584996778899', notes: 'Avaliação inicial' }
  ],
  procedures: [
    { id: 1, name: 'Avaliação Clínica', equipment: 'Kit clínico estéril', price: 120 },
    { id: 2, name: 'Limpeza (Profilaxia)', equipment: 'Ultrassom e jato de bicarbonato', price: 220 },
    { id: 3, name: 'Clareamento Dental', equipment: 'Moldeira / Laser LED', price: 650 },
    { id: 4, name: 'Restauração em Resina', equipment: 'Fotopolimerizador e kit resina', price: 280 },
    { id: 5, name: 'Manutenção de Aparelho', equipment: 'Alicates ortodônticos', price: 180 }
  ],
  appointments: [
    { id: 1, date: '2026-12-26', time: '09:30', patientId: 1, procedureId: 3, price: 650, status: 'Confirmado' },
    { id: 2, date: '2026-12-26', time: '14:00', patientId: 2, procedureId: 5, price: 180, status: 'Agendado' },
    { id: 3, date: '2026-12-27', time: '10:00', patientId: 3, procedureId: 1, price: 120, status: 'Agendado' }
  ]
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatBRL(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatDate(iso) {
  if (!iso) return '-';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function whatsappLink(phone, text) {
  const digits = String(phone || '').replace(/\D/g, '');
  const full = digits.startsWith('55') ? digits : '55' + digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`;
}

// INÍCIO / ANIMAÇÃO / LOGIN
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const card = document.getElementById('login-card');
    if (card) card.classList.add('visible');
  }, 1500);

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('login-user').value.trim().toLowerCase();
    const pass = document.getElementById('login-pass').value.trim();
    const err = document.getElementById('login-error');

    if (user === 'meyriele' && pass === '1234') {
      err.classList.add('hidden');
      document.getElementById('intro-overlay').classList.add('hidden');
      document.getElementById('app').classList.remove('hidden');
      renderAll();
    } else {
      err.classList.remove('hidden');
    }
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    document.getElementById('app').classList.add('hidden');
    document.getElementById('intro-overlay').classList.remove('hidden');
  });

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('search-patient').addEventListener('input', renderPatients);
});

function switchView(viewName) {
  document.querySelectorAll('.nav-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active', v.id === `view-${viewName}`);
  });
}

function renderAll() {
  renderHome();
  renderPatients();
  renderAgenda();
  renderProcedures();
}

function getPatient(id) {
  return state.patients.find((p) => p.id === Number(id));
}

function getProcedure(id) {
  return state.procedures.find((p) => p.id === Number(id));
}

function renderHome() {
  document.getElementById('stat-patients').textContent = state.patients.length;
  document.getElementById('stat-appointments').textContent = state.appointments.length;
  const total = state.appointments.reduce((sum, a) => sum + Number(a.price || 0), 0);
  document.getElementById('stat-revenue').textContent = formatBRL(total);

  const tbody = document.getElementById('home-appointments-body');
  const sorted = [...state.appointments].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);

  if (!sorted.length) {
    tbody.innerHTML = '<tr><td colspan="5" class="muted">Nenhum atendimento agendado.</td></tr>';
    return;
  }

  tbody.innerHTML = sorted.map((a) => {
    const p = getPatient(a.patientId) || { name: 'Paciente', phone: '' };
    const proc = getProcedure(a.procedureId) || { name: 'Procedimento' };
    const msg = `Olá, ${p.name}! Aqui é do consultório da Dra. Meyriele Bezerra. Confirmando seu atendimento de ${proc.name} no dia ${formatDate(a.date)} às ${a.time}.`;
    return `
      <tr>
        <td>${formatDate(a.date)} · ${a.time}</td>
        <td>${p.name}</td>
        <td>${proc.name}</td>
        <td>${formatBRL(a.price)}</td>
        <td><a class="btn-wa" href="${whatsappLink(p.phone, msg)}" target="_blank" rel="noopener">Confirmar WhatsApp</a></td>
      </tr>
    `;
  }).join('');
}

function renderPatients() {
  const q = (document.getElementById('search-patient').value || '').toLowerCase();
  const list = state.patients.filter((p) =>
    p.name.toLowerCase().includes(q) || (p.phone || '').includes(q)
  );
  const tbody = document.getElementById('patients-body');

  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="muted">Nenhum paciente encontrado.</td></tr>';
    return;
  }

  tbody.innerHTML = list.map((p) => {
    const msg = `Olá, ${p.name}! Aqui é do consultório da Dra. Meyriele Bezerra.`;
    return `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.phone || '-'}</td>
        <td>${p.notes || '-'}</td>
        <td>
          <a class="btn-wa" href="${whatsappLink(p.phone, msg)}" target="_blank" rel="noopener">WhatsApp</a>
          <button class="btn-ghost" onclick="deletePatient(${p.id})">Excluir</button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderAgenda() {
  const sorted = [...state.appointments].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const tbody = document.getElementById('agenda-body');

  if (!sorted.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="muted">Nenhum agendamento cadastrado.</td></tr>';
    return;
  }

  tbody.innerHTML = sorted.map((a) => {
    const p = getPatient(a.patientId) || { name: 'Paciente', phone: '' };
    const proc = getProcedure(a.procedureId) || { name: 'Procedimento' };
    const msg = `Olá, ${p.name}! Confirmando seu atendimento de ${proc.name} com a Dra. Meyriele Bezerra no dia ${formatDate(a.date)} às ${a.time}.`;
    const badgeClass = a.status === 'Confirmado' ? 'badge ok' : 'badge';
    return `
      <tr>
        <td>${formatDate(a.date)}</td>
        <td>${a.time}</td>
        <td>${p.name}</td>
        <td>${proc.name}</td>
        <td>${formatBRL(a.price)}</td>
        <td><span class="${badgeClass}" style="cursor:pointer" onclick="toggleStatus(${a.id})">${a.status}</span></td>
        <td><a class="btn-wa" href="${whatsappLink(p.phone, msg)}" target="_blank" rel="noopener">Enviar msg</a></td>
      </tr>
    `;
  }).join('');
}

function renderProcedures() {
  const tbody = document.getElementById('procedures-body');
  if (!state.procedures.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="muted">Nenhum procedimento cadastrado.</td></tr>';
    return;
  }
  tbody.innerHTML = state.procedures.map((proc) => `
    <tr>
      <td><strong>${proc.name}</strong></td>
      <td>${proc.equipment || '-'}</td>
      <td>${formatBRL(proc.price)}</td>
      <td><button class="btn-ghost" onclick="deleteProcedure(${proc.id})">Excluir</button></td>
    </tr>
  `).join('');
}

function toggleStatus(id) {
  const appt = state.appointments.find((a) => a.id === id);
  if (!appt) return;
  appt.status = appt.status === 'Confirmado' ? 'Agendado' : 'Confirmado';
  saveState();
  renderAll();
}

function deletePatient(id) {
  if (!confirm('Remover este paciente?')) return;
  state.patients = state.patients.filter((p) => p.id !== id);
  saveState();
  renderAll();
}

function deleteProcedure(id) {
  if (!confirm('Remover este procedimento?')) return;
  state.procedures = state.procedures.filter((p) => p.id !== id);
  saveState();
  renderAll();
}

// MODAIS
function openModal(title, html) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

function openNewPatientModal() {
  openModal('Novo Paciente', `
    <form id="form-patient">
      <div class="form-group">
        <label>Nome completo</label>
        <input type="text" id="p-name" required />
      </div>
      <div class="form-group">
        <label>WhatsApp (com DDD)</label>
        <input type="tel" id="p-phone" placeholder="84999999999" required />
      </div>
      <div class="form-group">
        <label>Observações</label>
        <textarea id="p-notes" rows="2"></textarea>
      </div>
      <button type="submit" class="btn-primary full-width">Salvar Paciente</button>
    </form>
  `);

  document.getElementById('form-patient').addEventListener('submit', (e) => {
    e.preventDefault();
    state.patients.push({
      id: Date.now(),
      name: document.getElementById('p-name').value.trim(),
      phone: document.getElementById('p-phone').value.trim(),
      notes: document.getElementById('p-notes').value.trim()
    });
    saveState();
    closeModal();
    renderAll();
  });
}

function openNewProcedureModal() {
  openModal('Novo Procedimento', `
    <form id="form-proc">
      <div class="form-group">
        <label>Nome do procedimento</label>
        <input type="text" id="pr-name" required />
      </div>
      <div class="form-group">
        <label>Equipamento / material necessário</label>
        <input type="text" id="pr-equip" />
      </div>
      <div class="form-group">
        <label>Valor (R$)</label>
        <input type="number" step="0.01" id="pr-price" required />
      </div>
      <button type="submit" class="btn-primary full-width">Salvar Procedimento</button>
    </form>
  `);

  document.getElementById('form-proc').addEventListener('submit', (e) => {
    e.preventDefault();
    state.procedures.push({
      id: Date.now(),
      name: document.getElementById('pr-name').value.trim(),
      equipment: document.getElementById('pr-equip').value.trim(),
      price: Number(document.getElementById('pr-price').value)
    });
    saveState();
    closeModal();
    renderAll();
  });
}

function openNewAppointmentModal() {
  const patientOpts = state.patients.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
  const procOpts = state.procedures.map((p) => `<option value="${p.id}" data-price="${p.price}">${p.name} — ${formatBRL(p.price)}</option>`).join('');
  const firstPrice = state.procedures[0]?.price || 0;

  openModal('Novo Agendamento', `
    <form id="form-appt">
      <div class="form-group">
        <label>Paciente</label>
        <select id="a-patient" required>${patientOpts}</select>
      </div>
      <div class="form-group">
        <label>Procedimento</label>
        <select id="a-proc" required>${procOpts}</select>
      </div>
      <div class="form-group">
        <label>Data</label>
        <input type="date" id="a-date" required />
      </div>
      <div class="form-group">
        <label>Hora</label>
        <input type="time" id="a-time" required />
      </div>
      <div class="form-group">
        <label>Valor (R$)</label>
        <input type="number" step="0.01" id="a-price" value="${firstPrice}" required />
      </div>
      <button type="submit" class="btn-primary full-width">Agendar</button>
    </form>
  `);

  const procSelect = document.getElementById('a-proc');
  procSelect.addEventListener('change', () => {
    const opt = procSelect.options[procSelect.selectedIndex];
    document.getElementById('a-price').value = opt.dataset.price || 0;
  });

  document.getElementById('form-appt').addEventListener('submit', (e) => {
    e.preventDefault();
    state.appointments.push({
      id: Date.now(),
      patientId: Number(document.getElementById('a-patient').value),
      procedureId: Number(document.getElementById('a-proc').value),
      date: document.getElementById('a-date').value,
      time: document.getElementById('a-time').value,
      price: Number(document.getElementById('a-price').value),
      status: 'Agendado'
    });
    saveState();
    closeModal();
    renderAll();
  });
}
