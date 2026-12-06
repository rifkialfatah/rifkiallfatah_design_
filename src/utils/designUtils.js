
export function filterDesain(
  daftarDesain,
  kataKunci = '',
  kategoriAktif = 'Semua'
) {
  if (!Array.isArray(daftarDesain)) {
    return [];
  }

  const keyword = kataKunci.trim().toLowerCase();

  return daftarDesain.filter((desain) => {
    const nama = (desain.nama || '').toLowerCase();

    const cocokNama = nama.includes(keyword);

    const cocokKategori =
      kategoriAktif === 'Semua' ||
      desain.kategori === kategoriAktif;

    return cocokNama && cocokKategori;
  });
}

export function getDaftarKategori(daftarDesain) {
  if (!Array.isArray(daftarDesain)) {
    return ['Semua'];
  }

  return [
    'Semua',
    ...new Set(
      daftarDesain
        .map((desain) => desain.kategori)
        .filter(Boolean)
    ),
  ];
}
