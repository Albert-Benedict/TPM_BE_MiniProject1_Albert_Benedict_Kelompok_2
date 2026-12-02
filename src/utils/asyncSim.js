// Simulasi delay operasi jaringan menggunakan Promise + setTimeout
export const simulateNetworkRequest = (actionName, delayMs = 550) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulasi error jaringan acak 5% untuk menguji blok try...catch
      const shouldFail = Math.random() < 0.05;

      if (shouldFail) {
        reject(new Error(`Gagal menyinkronkan data saat ${actionName}. Coba lagi.`));
      } else {
        resolve(`Sukses: ${actionName}`);
      }
    }, delayMs);
  });
};