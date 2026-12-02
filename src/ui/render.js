import { formatRupiah } from '../utils/helpers.js';

const tbody = document.querySelector('#expense-list');
const emptyState = document.querySelector('#empty-state');
const totalExpenseEl = document.querySelector('#total-expense');
const totalItemsEl = document.querySelector('#total-items');
const perPersonEl = document.querySelector('#per-person');
const statusBanner = document.querySelector('#status-banner');

// Render ringkasan total pengeluaran dan pembagian patungan
export const renderSummary = (totalAmount, itemCount, memberCount) => {
  const validMembers = Math.max(1, Number(memberCount) || 1);
  const splitAmount = Math.ceil(totalAmount / validMembers);

  totalExpenseEl.textContent = formatRupiah(totalAmount);
  totalItemsEl.textContent = `${itemCount} item`;
  perPersonEl.textContent = formatRupiah(splitAmount);
};

// Render daftar pengeluaran ke tabel menggunakan createElement & textContent
export const renderExpenseTable = (items, { onEdit, onDelete }) => {
  while (tbody.firstChild) {
    tbody.removeChild(tbody.firstChild);
  }

  if (items.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  items.forEach(({ id, title, category, amount, pic }) => {
    const tr = document.createElement('tr');

    const tdId = document.createElement('td');
    tdId.textContent = id;

    const tdTitle = document.createElement('td');
    tdTitle.textContent = title;

    const tdCategory = document.createElement('td');
    const badge = document.createElement('span');
    badge.classList.add('badge');
    badge.textContent = category;
    tdCategory.appendChild(badge);

    const tdAmount = document.createElement('td');
    tdAmount.textContent = formatRupiah(amount);

    const tdPic = document.createElement('td');
    tdPic.textContent = pic;

    const tdActions = document.createElement('td');
    const actionGroup = document.createElement('div');
    actionGroup.classList.add('action-group');

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.classList.add('btn', 'btn-edit');
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => onEdit(id));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.classList.add('btn', 'btn-delete');
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => onDelete(id));

    actionGroup.append(editBtn, deleteBtn);
    tdActions.appendChild(actionGroup);

    tr.append(tdId, tdTitle, tdCategory, tdAmount, tdPic, tdActions);
    tbody.appendChild(tr);
  });
};

// Menampilkan pesan error validasi form
export const displayFormErrors = (errors = {}) => {
  document.querySelector('#error-title').textContent = errors.title || '';
  document.querySelector('#error-category').textContent = errors.category || '';
  document.querySelector('#error-amount').textContent = errors.amount || '';
  document.querySelector('#error-pic').textContent = errors.pic || '';
};

// Menampilkan banner status loading atau error async
export const setStatusBanner = (message, isError = false) => {
  if (!message) {
    statusBanner.classList.add('hidden');
    return;
  }
  statusBanner.textContent = message;
  statusBanner.classList.remove('hidden', 'error');
  if (isError) statusBanner.classList.add('error');
};