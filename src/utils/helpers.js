// Membuat kode transaksi acak (contoh: KAS-518)
export const generateExpenseCode = () => {
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `KAS-${randomNum}`;
};

// Format angka ke mata uang Rupiah
export const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);

// Validasi input form
export const validateExpenseInput = ({ title, category, amount, pic }) => {
  const errors = {};

  if (!title || title.trim().length < 3) {
    errors.title = 'Nama pengeluaran wajib diisi (minimal 3 karakter).';
  }

  if (!category) {
    errors.category = 'Silakan pilih kategori pengeluaran.';
  }

  const nominal = Number(amount);
  if (!amount || Number.isNaN(nominal) || nominal <= 0) {
    errors.amount = 'Nominal harus berupa angka lebih besar dari 0.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pic || !emailRegex.test(pic.trim())) {
    errors.pic = 'Masukkan alamat email penanggung jawab yang valid.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};