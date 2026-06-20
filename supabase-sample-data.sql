insert into content (
  title,
  slug,
  description,
  category,
  subcategory,
  image_url,
  gallery_images,
  author,
  version,
  game,
  installation_guide,
  download_url,
  views,
  downloads
)
values (
  'Black Mesa Ambient Patch',
  'black-mesa-ambient-patch',
  'Un paquete de sonido y texturas para recrear la atmósfera industrial de Black Mesa en Half-Life 1.',
  'Mods',
  'Ambient',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  array[
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80'
  ]::text[],
  'Black Mesa Research',
  '1.0.0',
  'Half-Life 1',
  '1. Descomprime el archivo en la carpeta de instalación de Half-Life.\n2. Copia los archivos a la carpeta addons.\n3. Inicia el juego y selecciona el mod desde la lista.',
  'https://example.com/download/black-mesa-ambient-patch',
  1453,
  321
);
