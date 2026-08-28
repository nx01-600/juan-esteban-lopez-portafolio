const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/img/**/*.jpg', {
  eager: true,
});

const registry = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  const key = path.replace('../assets/img/', '').replace('.jpg', '');
  registry.set(key, mod.default);
}

/** Resolve a source image by "folder/number", e.g. pick('p7', '10'). */
export function pick(folder: string, name: string): ImageMetadata {
  const found = registry.get(`${folder}/${name}`);
  if (!found) throw new Error(`Imagen no encontrada: ${folder}/${name}`);
  return found;
}

/** Resolve several images from the same folder in one call. */
export function pickAll(folder: string, names: string[]): ImageMetadata[] {
  return names.map((name) => pick(folder, name));
}
