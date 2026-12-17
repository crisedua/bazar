import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CalendarDays, ChevronDown, ChevronRight, CircleHelp, Gift, Instagram, LayoutGrid, Map as MapIcon, MapPin, MessageCircle,
  Play, Search, ShoppingBag, Sparkles, Store, X,
} from 'lucide-react';
import MarketMap from './MarketMap.jsx';
import { categories, guests, vendors, whatsappLink } from './catalogo.js';
import './styles.css';

const venue = 'Estacionamiento Unimarc Placilla';
const eventDates = '18 al 24 de diciembre de 2026';
const organizerWhatsApp = 'https://wa.me/56998441852';
const categorized = new Map(categories.map(({ id, label }) => [id, label]));
const numberOfStands = 15;
// El catálogo muestra solo emprendimientos. Los stands sin ficha existen para el plano,
// donde abren una ficha pendiente.
const profiles = [
  ...vendors,
  ...Array.from({ length: numberOfStands }, (_, index) => ({ id: `stand-${index + 1}`, stand: index + 1 }))
    .filter(({ stand }) => !vendors.some(vendor => vendor.stand === stand)),
  ...guests,
];

// Registra en Google Analytics los contactos que genera cada ficha.
function track(event, emprendimiento) {
  if (typeof window.gtag === 'function') window.gtag('event', event, { emprendimiento });
}

function simplify(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function asset(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Bazar Navideño, inicio">
      <img src={asset('assets/bazar.svg')} alt="" width="42" height="42" />
      <span><strong>Bazar Navideño</strong><small>FUNDADORES DE PLACILLA</small></span>
    </a>
  );
}

function Header() {
  return (
    <header className="site-header" id="inicio">
      <div className="shell nav">
        <Brand />
        <nav aria-label="Navegación principal">
          <a href="#emprendimientos">Emprendimientos</a>
          <a href="#invitados">Invitados</a>
          <a href="#mapa">Mapa de stands</a>
          <a className="nav-visit" href="#visita"><MapPin size={16} /> Ubicación</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-layout">
          <div className="hero-content">
            <p className="kicker"><Sparkles size={15} /> NAVIDAD DE VERANO · PLACILLA</p>
            <h1 id="hero-title">Bazar <em>Navideño</em></h1>
            <p className="hero-place">Fundadores de Placilla</p>
            <p className="hero-copy">Encuentra regalos, sabores y creaciones de emprendimientos locales. Explora el bazar antes de tu visita.</p>
            <div className="hero-actions">
              <a className="button primary" href="#emprendimientos"><ShoppingBag size={19} /> Explorar emprendimientos</a>
              <a className="button translucent" href="#mapa"><MapIcon size={19} /> Ver mapa de stands</a>
            </div>
          </div>
          <video className="hero-video" controls playsInline preload="none"
            poster={asset('assets/bazar-recorrido-portada.webp')}
            width="1920" height="1080" aria-label="Video del recorrido del Bazar Navideño">
            <source src={asset('assets/Bazar_Navideno_Recorrido.mp4')} type="video/mp4" />
            <a href={asset('assets/Bazar_Navideno_Recorrido.mp4')}>Ver video del recorrido</a>
          </video>
        </div>
      </section>
      <div className="event-strip">
        <div className="shell event-strip-inner">
          <a href="#visita"><CalendarDays size={20} /><span>{eventDates}</span></a>
          <a href="#visita"><img src={asset('assets/unimarc-logo.webp')} alt="" width="24" height="24" /><span>{venue}</span></a>
          <a href="#mapa"><Store size={20} /><span>{numberOfStands} stands numerados</span></a>
        </div>
      </div>
    </>
  );
}

function StandCard({ item, onSelect }) {
  const { id, stand, name, category, description, products, photos, sample } = item;
  const cover = photos?.[0];
  return (
    <article className="stand-card">
      <div className="card-image">
        {cover ? <img src={asset(cover.src)} alt={cover.alt} loading="lazy" /> : <Store size={37} strokeWidth={1.25} />}
        {stand && <span className="stand-label">Stand {String(stand).padStart(2, '0')}</span>}
      </div>
      <div className="card-text">
        <p className="card-category">{categorized.get(category)}</p>
        <h3>{name}</h3>
        <p>{products.length ? products.slice(0, 2).join(' · ') : description}</p>
        <button className="card-link" type="button" onClick={() => onSelect(id)}
          aria-label={`Ver ficha de ${name}${sample ? ', de ejemplo' : ''}`}>
          Ver ficha <ChevronRight size={18} />
        </button>
      </div>
    </article>
  );
}

function Catalog({ onSelect }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const search = simplify(query.trim());
  const results = vendors.filter(item => (
    (category === 'all' || item.category === category)
    && simplify([item.stand && `stand ${item.stand}`, item.name, categorized.get(item.category), ...item.products].filter(Boolean).join(' ')).includes(search)
  ));
  const firstRow = results.slice(0, 2);
  const moreVendors = results.slice(2);

  return (
    <section className="catalog shell" id="emprendimientos" aria-labelledby="catalog-title">
      <div className="catalog-header">
        <div>
          <h2 id="catalog-title">Emprendimientos</h2>
          <p>Descubre qué puedes encontrar en el bazar.</p>
        </div>
        <div className="search">
          <Search size={20} aria-hidden="true" />
          <input type="search" value={query} onChange={event => setQuery(event.target.value)}
            placeholder="Buscar productos o stands" aria-label="Buscar productos o stands" />
        </div>
      </div>
      <div className="categories" role="group" aria-label="Categorías">
        {[{ id: 'all', label: 'Todos' }, ...categories].map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={id === category}
            onClick={() => setCategory(id)}>
            {id === 'all' && <LayoutGrid size={16} />} {label}
          </button>
        ))}
      </div>
      {vendors.some(vendor => vendor.sample) && (
        <p className="sample-note"><CircleHelp size={16} /> Catálogo preliminar con emprendimientos y productos de ejemplo.</p>
      )}
      <div aria-live="polite" className="sr-only">{results.length} resultados</div>
      <div className="catalog-opening">
        {firstRow.length ? (
          <div className="card-grid catalog-first-row">
            {firstRow.map(item => <StandCard key={item.id} item={item} onSelect={onSelect} />)}
          </div>
        ) : (
          <div className="empty">
            <Search size={28} />
            <h3>No encontramos resultados</h3>
            <p>Prueba con otro producto, nombre o número de stand.</p>
            <button type="button" className="button outlined" onClick={() => { setQuery(''); setCategory('all'); }}>Limpiar filtros</button>
          </div>
        )}
        <Guests onSelect={onSelect} />
      </div>
      {moreVendors.length > 0 && (
        <div className="card-grid">
          {moreVendors.map(item => <StandCard key={item.id} item={item} onSelect={onSelect} />)}
        </div>
      )}
    </section>
  );
}

function Guests({ onSelect }) {
  return (
    <section className="guest-section" id="invitados" aria-labelledby="guest-title">
      <h2 id="guest-title">También en el bazar</h2>
      <ul className="guest-list">
        {guests.map(({ id, name, photos }) => (
          <li key={id}>
            <button className="guest-link" type="button" onClick={() => onSelect(id)} aria-label={`Ver ficha de ${name}`}>
              <span className="guest-photo" aria-hidden="true">
                {photos?.[0] ? <img src={asset(photos[0].src)} alt="" loading="lazy" /> : <Store size={22} />}
              </span>
              <span className="guest-name">{name}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Gallery({ photos = [], video, name }) {
  const [current, setCurrent] = useState(video ? null : 0);
  const photo = photos[current];
  const showingVideo = current === null;

  return (
    <div className={video ? 'gallery gallery-with-video' : 'gallery'}>
      {showingVideo ? (
        <video className="gallery-main gallery-video" controls playsInline preload="none"
          poster={asset(video.poster)} aria-label={`Video de ${name}`}>
          <source src={asset(video.src)} type="video/mp4" />
          <a href={asset(video.src)}>Ver video de {name}</a>
        </video>
      ) : (
        <img className="gallery-main" src={asset(photo.src)} alt={photo.alt} />
      )}
      {(photos.length > 1 || (video && photos.length > 0)) && (
        <ul className="gallery-thumbs" aria-label={video ? 'Video y fotos de productos' : 'Fotos de productos'}>
          {video && (
            <li>
              <button className="gallery-video-toggle" type="button" aria-current={showingVideo}
                onClick={() => setCurrent(null)}>
                <Play size={17} aria-hidden="true" /> Video
              </button>
            </li>
          )}
          {photos.map(({ src, alt }, index) => (
            <li key={src}>
              <button type="button" aria-current={index === current} onClick={() => setCurrent(index)}
                aria-label={`Foto ${index + 1} de ${photos.length}: ${alt}`}>
                <img src={asset(src)} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StandDialog({ item, close, locate }) {
  const dialog = useRef(null);
  const body = useRef(null);
  const content = useRef(null);
  const [canScrollDown, setCanScrollDown] = useState(false);

  useEffect(() => {
    const node = dialog.current;
    const viewport = body.current;
    const updateScrollHint = () => {
      setCanScrollDown(Math.ceil(viewport.scrollTop + viewport.clientHeight) < viewport.scrollHeight);
    };

    node.showModal();
    viewport.addEventListener('scroll', updateScrollHint, { passive: true });
    const observer = new ResizeObserver(updateScrollHint);
    observer.observe(viewport);
    observer.observe(content.current);
    updateScrollHint();

    return () => {
      observer.disconnect();
      viewport.removeEventListener('scroll', updateScrollHint);
      node.close();
    };
  }, []);

  const link = whatsappLink(item.whatsapp, item.name);
  const hasGallery = Boolean(item.video || item.photos?.length);
  return (
    <dialog ref={dialog} className="stand-dialog" aria-labelledby="stand-dialog-title"
      onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="dialog-inner">
        <header className="dialog-header">
          <div>
            <p className="card-category">{item.stand ? `Stand ${item.stand}` : categorized.get(item.category)}{item.sample ? ' · Ficha de ejemplo' : ''}</p>
            <h2 id="stand-dialog-title">{item.name ?? `Stand ${item.stand}`}</h2>
          </div>
          <button type="button" className="close-button" aria-label="Cerrar ficha" onClick={close}><X size={24} /></button>
        </header>
        <div className="dialog-body" ref={body} role="region" aria-label="Información del emprendimiento" tabIndex={0}>
          <div className={hasGallery ? 'dialog-content with-gallery' : 'dialog-content'} ref={content}>
            {hasGallery && <Gallery photos={item.photos} video={item.video} name={item.name} />}
            <div className="dialog-details">
              <p>{item.description ?? 'El emprendimiento y sus productos están por confirmar.'}</p>
              {item.products?.length > 0 && (
                <section className="products" aria-label="Productos">
                  <h3>Productos</h3>
                  <ul>{item.products.map(product => <li key={product}>{product}</li>)}</ul>
                </section>
              )}
            </div>
          </div>
        </div>
        <footer className="dialog-footer">
          {canScrollDown && <p className="dialog-scroll-hint"><ChevronDown size={16} /> Desplázate para ver más</p>}
          <div className="dialog-actions">
            {link ? (
              <a className="button contact" href={link} target="_blank" rel="noopener noreferrer"
                onClick={() => track('clic_whatsapp', item.name ?? `Stand ${item.stand}`)}>
                <MessageCircle size={19} /> Escribir por WhatsApp
              </a>
            ) : !item.guest && (
              <p className="contact-pending"><MessageCircle size={18} /> WhatsApp por confirmar</p>
            )}
            {item.instagram && (
              <a className="button outlined" href={`https://www.instagram.com/${item.instagram}/`} target="_blank" rel="noopener noreferrer"
                onClick={() => track('clic_instagram', item.name)}>
                <Instagram size={18} /> Ver Instagram
              </a>
            )}
            {item.stand && (
              <button className="button outlined" type="button" onClick={() => locate(item.stand)}>
                <MapPin size={18} /> Ubicar en el mapa
              </button>
            )}
          </div>
        </footer>
      </div>
    </dialog>
  );
}

function Visit() {
  return (
    <section className="visit" id="visita" aria-labelledby="visit-title">
      <div className="shell visit-content">
        <div className="visit-icon"><MapPin size={30} strokeWidth={1.5} /></div>
        <div>
          <h2 id="visit-title">Visita el bazar</h2>
          <p><strong>{venue}</strong> · Unimarc Curauma</p>
          <p>Av. Obispo Valdés 1170, Placilla de Peñuelas, Valparaíso.</p>
          <p className="visit-status">{eventDates} · Horario por confirmar.</p>
        </div>
        <div className="visit-actions">
          <a className="button outlined" href="https://www.google.com/maps/search/?api=1&query=Unimarc+Curauma%2C+Av.+Obispo+Vald%C3%A9s+1170%2C+Valpara%C3%ADso"
            target="_blank" rel="noopener noreferrer"><MapPin size={18} /> Cómo llegar</a>
          <a className="button outlined" href={organizerWhatsApp} target="_blank" rel="noopener noreferrer"
            onClick={() => track('clic_whatsapp', 'Organización')}>
            <MessageCircle size={18} /> Contactar a la organización
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  const [located, setLocated] = useState(null);
  const openFrom = useRef(null);

  function selectItem(id) {
    openFrom.current = document.activeElement;
    const opened = profiles.find(item => item.id === id);
    track('ver_ficha', opened?.name ?? `Stand ${opened?.stand}`);
    setSelected(id);
  }

  function closeStand() {
    setSelected(null);
    requestAnimationFrame(() => openFrom.current?.focus());
  }

  function locateStand(stand) {
    setSelected(null);
    setLocated(stand);
    requestAnimationFrame(() => {
      const map = document.getElementById('mapa');
      const standButton = map.querySelector(`[data-stand="${stand}"]`);
      map.scrollIntoView();
      standButton?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <a className="skip-link" href="#emprendimientos">Saltar al catálogo</a>
      <Header />
      <main>
        <Hero />
        <Catalog onSelect={selectItem} />
        <MarketMap vendors={vendors} located={located}
          onSelect={stand => selectItem(profiles.find(item => item.stand === stand).id)} />
        <Visit />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <span><Gift size={17} /> Fundadores de Placilla · 2026</span>
        </div>
      </footer>
      {selected !== null && <StandDialog item={profiles.find(item => item.id === selected)} close={closeStand} locate={locateStand} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
