import { useEffect, useMemo, useState } from 'react';
import { supabase, hasSupabaseConfig } from './lib/supabaseClient';
import { sampleContent, type ContentItem } from './data/sampleContent';

const categoryStyles: Record<string, string> = {
  Mods: 'mod-card-tag',
  Models: 'model-card-tag',
  Sounds: 'sound-card-tag',
  Tutorials: 'tutorial-card-tag',
  Maps: 'map-card-tag',
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function App() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [filtered, setFiltered] = useState<ContentItem[]>([]);
  const [selected, setSelected] = useState<ContentItem | null>(null);
  const [status, setStatus] = useState('Cargando catálogo...');
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('Todos');
  const [adminMode, setAdminMode] = useState(false);

  useEffect(() => {
    async function loadContent() {
      if (hasSupabaseConfig && supabase) {
        const response = (await supabase
          .from('content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(20)) as { data: ContentItem[] | null; error: unknown };

        const { data, error } = response;
        if (error || !data) {
          console.error('Supabase carga fallida:', error);
          setStatus('No se pudo cargar desde Supabase. Mostrando catálogo demo.');
          setItems(sampleContent);
          return;
        }

        setItems(data);
        setStatus('Catalogo cargado desde Supabase.');
      } else {
        setStatus('Catálogo demo: configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.');
        setItems(sampleContent);
      }
    }

    loadContent();
  }, []);

  useEffect(() => {
    const query = search.toLowerCase();
    const results = items.filter((item) => {
      const matchesSearch = [item.title, item.description, item.category, item.subcategory, item.tags.join(' ')].some((text) =>
        text.toLowerCase().includes(query),
      );
      const matchesCategory = filterCategory === 'Todos' || item.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
    setFiltered(results);
  }, [items, search, filterCategory]);

  const categories = useMemo(
    () => ['Todos', ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );

  return (
    <div className="app-shell">
      <div className="scanlines" />
      <header className="app-header">
        <div>
          <span className="brand">BLACK MESA HUB</span>
          <p className="subtitle">Catálogo tipo tienda para buscar tus descargas de Half-Life.</p>
        </div>
        <nav className="top-nav">
          <button
            onClick={() => {
              setAdminMode(false);
              setFilterCategory('Todos');
            }}
          >
            CATÁLOGO
          </button>
          <button
            onClick={() => {
              setAdminMode(false);
              setFilterCategory('Tutorials');
            }}
          >
            TUTORIALES
          </button>
          <button
            onClick={() => {
              setAdminMode(false);
              setFilterCategory('Models');
            }}
          >
            MODELOS
          </button>
          <button
            onClick={() => {
              setAdminMode(false);
              setFilterCategory('Sounds');
            }}
          >
            AUDIO
          </button>
          <button onClick={() => setAdminMode(true)}>ADMIN</button>
        </nav>
      </header>

      <main className="content-area">
        <section className="hero-panel">
          <div>
            <h1>{adminMode ? 'Administración del catálogo' : 'Encuentra tu próximo recurso para Half-Life'}</h1>
            <p>{status}</p>
          </div>
          <div className="hero-info">
            <span>{items.length} artículos</span>
            <span>Marketplace estilo Black Mesa</span>
          </div>
        </section>

        {adminMode ? (
          <section className="admin-panel">
            <h2>Administración</h2>
            <p>Configuración rápida para Supabase Free, auth y contenido.</p>
            <ul>
              <li>Tabla <code>content</code> para cada recurso.</li>
              <li>Bucket público <code>images</code> para las miniaturas.</li>
              <li>Ejemplo local con plantilla ecommerce ya listo.</li>
            </ul>
          </section>
        ) : (
          <>
            <section className="search-panel">
              <input
                type="search"
                placeholder="Busca por título, categoría o etiqueta..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <select value={filterCategory} onChange={(event) => setFilterCategory(event.target.value)}>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </section>

            <section className="grid-section">
              {filtered.map((item) => (
                <article key={item.id} className="content-card" onClick={() => setSelected(item)}>
                  <div className="card-image" style={{ backgroundImage: `url(${item.image_url})` }} />
                  <div className="card-body">
                    <div className={categoryStyles[item.category] ?? 'default-card-tag'}>{item.category}</div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="card-meta">
                      <span>{item.author}</span>
                      <span>{item.price}</span>
                    </div>
                    <div className="card-meta-sub">
                      <span>⭐ {item.rating.toFixed(1)}</span>
                      <span>{item.size}</span>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}

        {selected ? (
          <section className="detail-panel">
            <button className="close-button" onClick={() => setSelected(null)}>
              Cerrar
            </button>
            <div className="detail-grid">
              <div className="detail-image" style={{ backgroundImage: `url(${selected.image_url})` }} />
              <div className="detail-copy">
                <h2>{selected.title}</h2>
                <p className="detail-category">
                  {selected.category} / {selected.subcategory}
                </p>
                <p>{selected.description}</p>
                <div className="detail-list">
                  <div>
                    <strong>Precio:</strong> {selected.price}
                  </div>
                  <div>
                    <strong>Valoración:</strong> {selected.rating.toFixed(1)} / 5
                  </div>
                  <div>
                    <strong>Tamaño:</strong> {selected.size}
                  </div>
                  <div>
                    <strong>Juego:</strong> {selected.game}
                  </div>
                  <div>
                    <strong>Autor:</strong> {selected.author}
                  </div>
                  <div>
                    <strong>Publicado:</strong> {formatDate(selected.created_at)}
                  </div>
                </div>
                <div className="download-panel">
                  <a href={selected.download_url} target="_blank" rel="noreferrer">
                    Descargar artículo
                  </a>
                </div>
                <div className="installation-guide">
                  <h3>Guía de instalación</h3>
                  <pre>{selected.installation_guide}</pre>
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
