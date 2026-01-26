const tambah = require('./kalkulator');

test('menjumlahkan 1 + 2 harus sama dengan 3', () => {
    expect(tambah(1, 2)).toBe(3);
});

test('menjumlahkan angka negatif', () => {
    expect(tambah(-1, -1)).toBe(-2);
});