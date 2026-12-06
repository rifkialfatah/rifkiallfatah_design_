import { describe, it, expect } from 'vitest';

import {
  filterDesain,
  getDaftarKategori,
} from './designUtils.js';
const dataDesain = [
  {
    id: 1,
    nama: 'Poster Dies Natalis',
    kategori: 'Poster',
  },
  {
    id: 2,
    nama: 'Logo Organisasi',
    kategori: 'Branding',
  },
  {
    id: 3,
    nama: 'Poster Seminar',
    kategori: 'Poster',
  },
];

describe('filterDesain', () => {
  it('menampilkan desain berdasarkan nama', () => {
    const hasil = filterDesain(
      dataDesain,
      'Dies Natalis'
    );

    expect(hasil).toHaveLength(1);
    expect(hasil[0].id).toBe(1);
  });

  it('menampilkan desain berdasarkan kategori', () => {
    const hasil = filterDesain(
      dataDesain,
      '',
      'Poster'
    );

    expect(hasil).toHaveLength(2);
  });

  it('menghasilkan array kosong jika tidak ditemukan', () => {
    const hasil = filterDesain(
      dataDesain,
      'Fotografi'
    );

    expect(hasil).toEqual([]);
  });
});

describe('getDaftarKategori', () => {
  it('menghasilkan kategori unik', () => {
    const hasil = getDaftarKategori(dataDesain);

    expect(hasil).toEqual([
      'Semua',
      'Poster',
      'Branding',
    ]);
  });

  it('menghasilkan Semua jika data kosong', () => {
    const hasil = getDaftarKategori([]);

    expect(hasil).toEqual(['Semua']);
  });

  it('menghasilkan Semua jika input bukan array', () => {
    const hasil = getDaftarKategori(null);

    expect(hasil).toEqual(['Semua']);
  });
});
