// ============================================
// src/utils/slugify.js
// ============================================
import slugifyLib from 'slugify';

export const createSlug = (text) =>
  slugifyLib(text, { lower: true, strict: true, trim: true });

export const createUniqueSlug = async (Model, text) => {
  let slug = createSlug(text);
  let count = 0;
  let candidate = slug;
  while (await Model.findOne({ slug: candidate })) {
    count++;
    candidate = `${slug}-${count}`;
  }
  return candidate;
};