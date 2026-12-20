export const VALID = ['low', 'medium', 'high'] as const;

export type Priority = (typeof VALID)[number];

export function normalizePriority(value: unknown): Priority {
  if (typeof value !== 'string') {
    return 'medium';
  }

  const normalized = value.trim().toLowerCase();

  if ((VALID as readonly string[]).includes(normalized)) {
    return normalized as Priority;
  }

  return 'medium';
}

export interface SuggestedPriority {
  priority: Priority;
  reason: string;
}

export function parseAiPriority(data: any): SuggestedPriority {
  const content = data?.choices?.[0]?.message?.content;

  if (typeof content !== 'string') {
    throw new Error('Respons AI kosong');
  }

  let parsed: any;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('Respons AI tidak valid');
  }

  const reason =
    typeof parsed?.reason === 'string'
      ? parsed.reason.trim().slice(0, 200)
      : '';

  return {
    priority: normalizePriority(parsed?.priority),
    reason: reason || 'Tidak ada alasan',
  };
}

// Normalisasi kategori desain
export const VALID_CATEGORIES = [
  'poster',
  'ilustrasi',
  'branding',
  'uiux',
] as const;

export type DesignCategory =
  (typeof VALID_CATEGORIES)[number];

export function normalizeCategory(
  value: unknown,
): DesignCategory {
  if (typeof value !== 'string') {
    return 'poster';
  }

  const normalized = value.trim().toLowerCase();

  if (
    (VALID_CATEGORIES as readonly string[])
      .includes(normalized)
  ) {
    return normalized as DesignCategory;
  }

  return 'poster';
}

// Parsing hasil generator deskripsi
export interface GeneratedDescription {
  title: string;
  description: string;
  category: DesignCategory;
}

export function parseAiDescription(
  data: any,
): GeneratedDescription {
  const content = data?.choices?.[0]?.message?.content;

  if (typeof content !== 'string') {
    throw new Error('Respons AI kosong');
  }

  let parsed: any;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('Format respons AI tidak valid');
  }

  const title =
    typeof parsed?.title === 'string'
      ? parsed.title.trim().slice(0, 200)
      : '';

  const description =
    typeof parsed?.description === 'string'
      ? parsed.description.trim().slice(0, 1000)
      : '';

  if (!title || !description) {
    throw new Error('Judul atau deskripsi AI tidak valid');
  }

  return {
    title,
    description,
    category: normalizeCategory(parsed?.category),
  };
}
