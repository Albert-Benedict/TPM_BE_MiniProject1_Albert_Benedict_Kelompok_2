let expenses = [
  {
    id: 'KAS-201',
    title: 'Snack & Air Mineral Panitia',
    category: 'Konsumsi',
    amount: 240000,
    pic: 'Albert@gmail.com'
  },
  {
    id: 'KAS-202',
    title: 'Sewa Sound System & Mic',
    category: 'Sewa Tempat',
    amount: 450000,
    pic: 'Benedict@gmail.com'
  }
];

// Mengambil salinan seluruh data pengeluaran menggunakan spread operator
export const getAllExpenses = () => [...expenses];

// Mencari 1 data berdasarkan ID menggunakan .find()
export const getExpenseById = (id) => expenses.find((item) => item.id === id);

// Mencari data berdasarkan kata kunci judul atau kategori menggunakan .filter()
export const searchExpenses = (keyword) => {
  const query = keyword.toLowerCase().trim();
  return expenses.filter(({ title, category }) =>
    title.toLowerCase().includes(query) || category.toLowerCase().includes(query)
  );
};

// Menghitung total nominal pengeluaran menggunakan .reduce()
export const calculateTotalExpense = (list = expenses) =>
  list.reduce((sum, { amount }) => sum + Number(amount), 0);

// Menambah data baru menggunakan .push()
export const addExpense = (newItem) => {
  expenses.push(newItem);
  return newItem;
};

// Mengubah data menggunakan .findIndex() dan .map()
export const updateExpense = (id, updatedFields) => {
  const index = expenses.findIndex((item) => item.id === id);
  if (index === -1) return null;

  expenses = expenses.map((item) =>
    item.id === id ? { ...item, ...updatedFields } : item
  );
  return expenses[index];
};

// Menghapus data menggunakan .filter()
export const deleteExpense = (id) => {
  const initialLength = expenses.length;
  expenses = expenses.filter((item) => item.id !== id);
  return expenses.length < initialLength;
};