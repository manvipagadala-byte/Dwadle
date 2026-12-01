export const CATEGORIES = [
  "Psychology","Neuroscience","Biology","Medicine","Chemistry","Physics","Astronomy","Mathematics",
  "History","Anthropology","Philosophy","Architecture","Art","Music","Design","Typography",
  "Engineering","Computer Science","Artificial Intelligence","Programming","Cybersecurity","Linguistics",
  "Economics","Politics","Behavioral Science","Ecology","Evolution","Ancient Civilizations","Religion",
  "Mythology","Culture","Military Strategy","Inventors","Famous Discoveries","Natural Phenomena",
  "Space Exploration","Business","Marketing","Innovation","Materials Science","Geography",
  "Oceanography","Cryptography","Statistics","Game Theory",
] as const;

export function randomCategory(exclude: string[] = []): string {
  const pool = CATEGORIES.filter((c) => !exclude.includes(c));
  const src = pool.length ? pool : CATEGORIES;
  return src[Math.floor(Math.random() * src.length)];
}
