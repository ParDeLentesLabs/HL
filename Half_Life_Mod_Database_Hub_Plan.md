# Proyecto: Half-Life Mod Database Hub

## Concepto general

Crear una plataforma web estilo "archivo digital de Black Mesa" dedicada
a la comunidad de Half-Life.

La web funcionará como un repositorio organizado de:

-   Mods
-   Models
-   Textures
-   Sounds
-   Sprites
-   Maps
-   Tutoriales de instalación

Los archivos pesados NO serán almacenados directamente en la plataforma.
La web usará enlaces externos de descarga (Mega, MediaFire, Google
Drive, etc.).

La plataforma almacenará: - Imágenes - Descripciones - Datos técnicos -
Tutoriales - Enlaces externos

La estética estará inspirada en: - Half-Life 1 - Black Mesa - Valve
1998 - Interfaces industriales - Consolas científicas retro

Debe sentirse como acceder a una terminal interna de Black Mesa.

------------------------------------------------------------------------

# Arquitectura

## Frontend

Recomendado: - React + Vite - CSS personalizado - Animaciones Javascript

## Backend

Usar Supabase:

-   PostgreSQL Database
-   Storage para imágenes
-   Authentication para administrador
-   API

## Hosting

Frontend: - Vercel

Backend: - Supabase Free

------------------------------------------------------------------------

# Storage Supabase

Bucket:

images

Estructura:

images/

    mods/
    models/
    sounds/
    tutorials/

Las imágenes serán cargadas a Supabase Storage y renderizadas mediante
URLs públicas.

------------------------------------------------------------------------

# Base de datos

## Tabla content

Campos:

-   id
-   title
-   slug
-   description
-   category
-   subcategory
-   image_url
-   gallery_images
-   author
-   version
-   game
-   installation_guide
-   download_url
-   created_at
-   views
-   downloads

------------------------------------------------------------------------

# Estadísticas

## Tabla visits

Registrar:

-   página visitada
-   contenido
-   fecha
-   país
-   IP hash

Objetivo:

Medir contenidos populares.

------------------------------------------------------------------------

## Tabla downloads

Registrar:

-   contenido descargado
-   fecha
-   referer
-   IP hash

Objetivo:

Saber qué archivos generan más interés.

------------------------------------------------------------------------

# Sistema de descarga con publicidad

Flujo:

Usuario

↓

Botón DOWNLOAD

↓

Página intermedia

↓

Publicidad

↓

Contador

↓

Descarga externa

Ejemplo:

/download/mod-name

Mostrar:

"INITIALIZING DOWNLOAD"

"Preparing external connection..."

------------------------------------------------------------------------

# Diseño UX/UI

Inspiración:

-   Half-Life Main Menu
-   Black Mesa Research Facility
-   Terminales CRT
-   Interfaces científicas

------------------------------------------------------------------------

# Menú

HOME

DATABASE

MODS

MODELS

SOUNDS

SPRITES

MAPS

TUTORIALS

ABOUT

Animaciones:

-   movimiento horizontal
-   brillo naranja
-   estilo consola

------------------------------------------------------------------------

# Tarjetas

Cada contenido:

-   Imagen
-   Nombre
-   Categoría
-   Autor
-   Versión
-   Botón View Details

------------------------------------------------------------------------

# Página detalle

Debe incluir:

-   Imagen principal
-   Galería
-   Descripción
-   Compatibilidad
-   Tutorial instalación
-   Botón Download

------------------------------------------------------------------------

# CSS

Colores:

Naranja Valve: #ff9900

Negro: #0a0a0a

Gris industrial: #444

Verde terminal: #66ff66

Efectos:

-   scanlines CRT
-   ruido visual ligero
-   paneles metálicos
-   bordes técnicos
-   animaciones suaves
-   efecto terminal

------------------------------------------------------------------------

# Panel administrador

Ruta:

/admin

Funciones:

-   Login
-   Crear contenido
-   Editar
-   Eliminar
-   Subir imágenes
-   Gestionar enlaces

------------------------------------------------------------------------

# SEO

URLs:

/mods/nombre-del-mod

Generar:

-   título
-   descripción
-   imagen

------------------------------------------------------------------------

# MVP

Implementar:

✅ Diseño Half-Life

✅ Supabase conectado

✅ Categorías

✅ CRUD administrador

✅ Subida imágenes

✅ Página detalles

✅ Links externos

✅ Estadísticas

✅ Sistema publicidad

------------------------------------------------------------------------

# Resultado esperado

Una plataforma que parezca una base de datos científica de Black Mesa
donde los usuarios exploran modificaciones de Half-Life como si
estuvieran accediendo a un sistema interno de investigación.
