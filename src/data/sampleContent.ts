export type ContentItem = {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  subcategory: string;
  image_url: string;
  gallery_images: string[];
  author: string;
  version: string;
  game: string;
  installation_guide: string;
  download_url: string;
  created_at: string;
  views: number;
  downloads: number;
  price: string;
  rating: number;
  size: string;
  tags: string[];
};

export const sampleContent: ContentItem[] = [
  {
    id: 1,
    title: 'HEV Suit Redux',
    slug: 'hev-suit-redux',
    description:
      'Mod visual que moderniza el traje HEV de Gordon Freeman con texturas detalladas y estilo Black Mesa. Incluye modelos optimizados y texturas para el inventario del juego.',
    category: 'Models',
    subcategory: 'Character',
    image_url: '/assets/Imagen_model_ejemplo.jpg',
    gallery_images: ['/assets/Imagen_model_ejemplo2.jpg', '/assets/Imagen_fondo_ejemplo.jpg'],
    author: 'Black Mesa Asset Labs',
    version: '1.2.0',
    game: 'Half-Life 1',
    installation_guide:
      '1. Descarga y descomprime el mod en la carpeta de Half-Life.\n2. Copia los archivos de modelo y textura en la carpeta del mod.\n3. Inicia el juego y carga el mod desde el menú de mods.',
    download_url: 'https://example.com/download/hev-suit-redux',
    created_at: '2026-06-19T12:00:00Z',
    views: 1987,
    downloads: 742,
    price: 'Gratis',
    rating: 4.8,
    size: '14 MB',
    tags: ['HEV', 'Freeman', 'Visual'],
  },
  {
    id: 2,
    title: 'Black Mesa Control Room',
    slug: 'black-mesa-control-room',
    description:
      'Mapa premium ambientado en una sala de control de Black Mesa con iluminación dinámica, paneles de terminal y rutas secretas.',
    category: 'Maps',
    subcategory: 'Environment',
    image_url: '/assets/Imagen_fondo_ejemplo.jpg',
    gallery_images: ['/assets/Imagen_model_ejemplo.jpg', '/assets/Imagen_model_ejemplo2.jpg'],
    author: 'Lambda Mapper',
    version: '0.9-beta',
    game: 'Half-Life 1',
    installation_guide:
      '1. Extrae el mapa en la carpeta maps de Half-Life.\n2. Abre la consola y ejecuta map blackmesa_control.\n3. Explora el nivel y descubre ubicaciones ocultas.',
    download_url: 'https://example.com/download/black-mesa-control-room',
    created_at: '2026-06-15T17:00:00Z',
    views: 3120,
    downloads: 1245,
    price: '$2.99',
    rating: 4.5,
    size: '28 MB',
    tags: ['Mapa', 'Control', 'Ambientación'],
  },
  {
    id: 3,
    title: 'Black Mesa Audio FX Pack',
    slug: 'black-mesa-audio-fx-pack',
    description:
      'Paquete sonoro con alarmas, terminales y efectos ambientales para reforzar la atmósfera de tu mod.',
    category: 'Sounds',
    subcategory: 'Ambient',
    image_url: '/assets/Imagen_model_ejemplo2.jpg',
    gallery_images: ['/assets/Imagen_fondo_ejemplo.jpg', '/assets/Imagen_model_ejemplo.jpg'],
    author: 'Aperture Audio',
    version: '1.0.1',
    game: 'Half-Life 1',
    installation_guide:
      '1. Copia los archivos de audio en la carpeta snd de Half-Life.\n2. Añade los sonidos al mod o reemplaza los existentes.\n3. Inicia el juego y prueba los efectos.',
    download_url: 'https://example.com/download/black-mesa-audio-fx-pack',
    created_at: '2026-06-12T10:45:00Z',
    views: 1760,
    downloads: 527,
    price: '$1.99',
    rating: 4.7,
    size: '9 MB',
    tags: ['Audio', 'FX', 'Black Mesa'],
  },
  {
    id: 4,
    title: 'Research Console Skin',
    slug: 'research-console-skin',
    description:
      'Interfaz de consola con estilo Black Mesa para tus tutoriales de instalación y páginas informativas.',
    category: 'Tutorials',
    subcategory: 'UI',
    image_url: '/assets/Imagen_model_ejemplo.jpg',
    gallery_images: ['/assets/Imagen_model_ejemplo2.jpg', '/assets/Imagen_fondo_ejemplo.jpg'],
    author: 'Black Mesa UI Works',
    version: '1.0.0',
    game: 'Half-Life 1',
    installation_guide:
      '1. Guarda los archivos de interfaz en la carpeta del proyecto.\n2. Configura el plugin de interfaz para tu mod de Half-Life.\n3. Activa la nueva skin desde las opciones.\n\nInstalación de BugfixedHL-Rebased en Half-Life cliente:\n4. Descarga el proyecto desde https://github.com/tmp64/BugfixedHL-Rebased/.\n5. Abre la carpeta local de tu Half-Life cliente (Steam: Botón derecho en Half-Life > Propiedades > Archivos locales > Ver archivos locales).\n6. Extrae el contenido de BugfixedHL-Rebased y copia los archivos sobre la carpeta principal de Half-Life, preservando la estructura de carpetas (por ejemplo, la carpeta `valve`).\n7. Si te pide reemplazar archivos, acepta y haz una copia de seguridad previa si quieres revertir.\n8. Inicia Half-Life desde Steam o con launch option `-game valve` para asegurarte de que el cliente use los archivos actualizados.',
    download_url: 'https://example.com/download/research-console-skin',
    created_at: '2026-06-08T14:20:00Z',
    views: 980,
    downloads: 412,
    price: 'Gratis',
    rating: 4.6,
    size: '6 MB',
    tags: ['UI', 'Skin', 'Tutorial'],
  },
  {
    id: 5,
    title: 'Black Mesa Sprite Pack',
    slug: 'black-mesa-sprite-pack',
    description:
      'Paquete de sprites temáticos de Black Mesa para HUD, enemigos y efectos de partículas. Ideal para mods de combate y UI retro en Half-Life.',
    category: 'Sprites',
    subcategory: 'FX',
    image_url: '/assets/Imagen_model_ejemplo2.jpg',
    gallery_images: ['/assets/Imagen_model_ejemplo.jpg', '/assets/Imagen_fondo_ejemplo.jpg'],
    author: 'Black Mesa SpriteWorks',
    version: '1.0.3',
    game: 'Half-Life 1',
    installation_guide:
      '1. Copia los sprites a la carpeta sprites de Half-Life.\n2. Reemplaza los archivos existentes o añade nuevos.\n3. Ejecuta el juego y activa el mod.',
    download_url: 'https://example.com/download/black-mesa-sprite-pack',
    created_at: '2026-06-20T09:00:00Z',
    views: 610,
    downloads: 233,
    price: '$0.99',
    rating: 4.4,
    size: '11 MB',
    tags: ['Sprites', 'HUD', 'FX'],
  },
];
