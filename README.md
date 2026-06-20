# Half-Life Mod Database Hub

Proyecto web inspirado en Black Mesa para mostrar mods, modelos, sonidos y tutoriales de Half-Life usando Supabase Free.

## Stack

- React + Vite
- TypeScript
- Supabase Free (PostgreSQL, Storage, Auth)

## Configuración

1. Crear proyecto en Supabase Free.
2. Agregar variables en `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

3. Ejecutar:

```bash
npm install
npm run dev
```

## Tablas necesarias en Supabase

Ejecutar SQL en Supabase SQL editor:

```sql
create table if not exists content (
  id serial primary key,
  title text not null,
  slug text not null unique,
  description text not null,
  category text not null,
  subcategory text,
  image_url text,
  gallery_images text[],
  author text,
  version text,
  game text,
  installation_guide text,
  download_url text,
  created_at timestamptz default now(),
  views integer default 0,
  downloads integer default 0
);
```

## Bucket de imágenes

- Nombre: `images`
- Visibilidad: pública
- Estructura sugerida:
  - `images/mods/`
  - `images/models/`
  - `images/sounds/`
  - `images/tutorials/`

## Nota sobre el ítem cargado

El proyecto ya incluye un contenido de ejemplo cargado en `src/data/sampleContent.ts`.
Si no dispones de Supabase aún, la aplicación mostrará este contenido localmente.

## Próximos pasos

- Crear panel `/admin` con autenticación Supabase.
- Subir imágenes reales al bucket `images`.
- Agregar rutas dinámicas para `/mods/[slug]`.
- Registrar visitas y descargas en tablas `visits` y `downloads`.
