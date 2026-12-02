import {
  getAllExpenses,
  getExpenseById,
  searchExpenses,
  calculateTotalExpense,
  addExpense,
  updateExpense,
  deleteExpense
} from './data/state.js';
import { generateExpenseCode, validateExpenseInput } from './utils/helpers.js';
import { simulateNetworkRequest } from './utils/asyncSim.js';
import { renderSummary, renderExpenseTable, displayFormErrors, setStatusBanner } from './ui/render.js';

const form = document.querySelector('#expense-form');
const formTitle = document.querySelector('#form-title');
const idInput = document.querySelector('#expense-id');
const titleInput = document.querySelector('#expense-title');
const categoryInput = document.querySelector('#expense-category');
const amountInput = document.querySelector('#expense-amount');
const picInput = document.querySelector('#expense-pic');
const submitBtn = document.querySelector('#btn-submit');
const cancelBtn = document.querySelector('#btn-cancel');
const searchInput = document.querySelector('#search-input');
const memberCountInput = document.querySelector('#member-count');

const resetFormState = () => {
  form.reset();
  idInput.value = '';
  formTitle.textContent = 'Catat Pengeluaran Baru';
  submitBtn.textContent = 'Simpan Pengeluaran';
  cancelBtn.classList.add('hidden');
  displayFormErrors({});
};

const handleEditRequest = (id) => {
  const item = getExpenseById(id);
  if (!item) return;

  const { title, category, amount, pic } = item;
  idInput.value = id;
  titleInput.value = title;
  categoryInput.value = category;
  amountInput.value = amount;
  picInput.value = pic;

  formTitle.textContent = `Edit Pengeluaran (${id})`;
  submitBtn.textContent = 'Perbarui Data';
  cancelBtn.classList.remove('hidden');
  displayFormErrors({});
};

const handleDeleteRequest = async (id) => {
  try {
    setStatusBanner(`Menghapus data ${id}...`);
    await simulateNetworkRequest(`penghapusan ${id}`, 500);

    deleteExpense(id);
    if (idInput.value === id) resetFormState();

    refreshUI();
    setStatusBanner(null);
  } catch (error) {
    setStatusBanner(error.message, true);
  }
};

const refreshUI = () => {
  const keyword = searchInput.value;
  const visibleItems = keyword ? searchExpenses(keyword) : getAllExpenses();
  const allItems = getAllExpenses();

  renderExpenseTable(visibleItems, {
    onEdit: handleEditRequest,
    onDelete: handleDeleteRequest
  });

  renderSummary(
    calculateTotalExpense(allItems),
    allItems.length,
    memberCountInput.value
  );
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    category: categoryInput.value,
    amount: Number(amountInput.value),
    pic: picInput.value.trim()
  };

  const { isValid, errors } = validateExpenseInput(payload);
  displayFormErrors(errors);
  if (!isValid) return;

  const editingId = idInput.value;
  submitBtn.disabled = true;

  try {
    if (editingId) {
      setStatusBanner(`Menyimpan perubahan ${editingId}...`);
      await simulateNetworkRequest(`pembaruan ${editingId}`, 550);
      updateExpense(editingId, payload);
    } else {
      setStatusBanner('Menambahkan pengeluaran ke kas...');
      await simulateNetworkRequest('penambahan pengeluaran', 550);
      addExpense({
        id: generateExpenseCode(),
        ...payload
      });
    }

    resetFormState();
    refreshUI();
    setStatusBanner(null);
  } catch (error) {
    setStatusBanner(error.message, true);
  } finally {
    submitBtn.disabled = false;
  }
});

cancelBtn.addEventListener('click', resetFormState);
searchInput.addEventListener('input', refreshUI);
memberCountInput.addEventListener('input', refreshUI);

const initApp = async () => {
  try {
    setStatusBanner('Memuat data kas acara...');
    await simulateNetworkRequest('inisialisasi kas', 500);
    refreshUI();
    setStatusBanner(null);
  } catch (error) {
    setStatusBanner(error.message, true);
  }
};

initApp();