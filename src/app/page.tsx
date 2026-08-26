'use client';

import { useEffect, useState } from 'react';

type Product = {
  name: string;
  category: string;
  price: string;
  image: string;
  tone: string;
};

const products: Product[] = [
  { name: 'The Solace Dress', category: 'Ready to wear', price: '₦185,000', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85', tone: 'cream' },
  { name: 'Abeni Co-ord', category: 'Two-piece set', price: '₦140,000', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85', tone: 'olive' },
  { name: 'The Imani Gown', category: 'Couture', price: 'From ₦480,000', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85', tone: 'rose' },
];

const defaultContent = {
  name: 'Atelier Nia',
  tagline: 'Clothes with a point of view.',
  announcement: 'Worldwide delivery now available',
};

export default function Home() {
  const [content, setContent] = useState(defaultContent);
  const [draft, setDraft] = useState(defaultContent);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('atelier-nia-content');
    if (stored) {
      const parsed = JSON.parse(stored);
      setContent(parsed);
      setDraft(parsed);
    }
  }, []);

  function saveContent() {
    setContent(draft);
    window.localStorage.setItem('atelier-nia-content', JSON.stringify(draft));
    setSaved(true);
    setEditing(false);
    window.setTimeout(() => setSaved(false), 2400);
  }

  return (
    <main className="site-shell">
      <div className="announcement"><span className="pulse" /> {content.announcement}<span>↗</span></div>
      <nav className="nav container">
        <a className="wordmark" href="#top">{content.name}<sup>®</sup></a>
        <div className="nav-links"><a href="#collection">Collection</a><a href="#atelier">The atelier</a><a href="#journal">Journal</a></div>
        <div className="nav-actions"><button className="studio-button" onClick={() => setEditing(true)}>Edit content</button><a className="bag-link" href="https://wa.me/2340000000000" target="_blank">WhatsApp <span>↗</span></a></div>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Lagos · Nigeria · Worldwide</p>
          <h1>{content.tagline.split(' ').map((word, index) => <span key={word + index}>{word} </span>)}</h1>
          <p className="hero-description">Couture sensibility, made for the rhythm of real life. Designed slowly in our Lagos atelier and made by hand, one considered piece at a time.</p>
          <div className="hero-actions"><a className="button dark" href="#collection">Explore the collection <span>↘</span></a><a className="text-link" href="https://wa.me/2340000000000" target="_blank">Book a private appointment <span>↗</span></a></div>
          <div className="hero-note"><span>01</span><span>New season /<br />Soft power</span></div>
        </div>
        <div className="hero-visual"><div className="hero-image" /><div className="image-caption"><span>Look 01 / 06</span><span>SS26 — A study in ease</span></div></div>
      </section>

      <section className="ticker"><div className="ticker-track">MADE IN LAGOS <i>✳</i> SHIPPED WORLDWIDE <i>✳</i> COUTURE &amp; READY TO WEAR <i>✳</i> MADE IN LAGOS <i>✳</i> SHIPPED WORLDWIDE <i>✳</i></div></section>

      <section className="collection container" id="collection">
        <div className="section-heading"><div><p className="eyebrow">The current edit / 01</p><h2>Pieces to live in.</h2></div><a className="text-link" href="https://wa.me/2340000000000" target="_blank">Request the full lookbook <span>↗</span></a></div>
        <div className="product-grid">{products.map((product, index) => <article className={`product-card ${product.tone}`} key={product.name}><div className="product-image" style={{ backgroundImage: `url(${product.image})` }}><span className="product-index">0{index + 1}</span><button className="quick-add" aria-label={`Enquire about ${product.name}`}>+</button></div><div className="product-meta"><div><h3>{product.name}</h3><p>{product.category}</p></div><strong>{product.price}</strong></div></article>)}</div>
      </section>

      <section className="atelier container" id="atelier"><div className="atelier-photo" /><div className="atelier-copy"><p className="eyebrow">A note from the atelier</p><h2>There is beauty<br /><em>in the making.</em></h2><p>Every Nia piece starts with a feeling: a line, a movement, a woman in a room. We make clothes that hold their own, then let you take up yours.</p><a className="text-link" href="https://wa.me/2340000000000" target="_blank">Meet the maker <span>↗</span></a></div></section>

      <footer className="footer container" id="journal"><div><a className="wordmark" href="#top">{content.name}<sup>®</sup></a><p>Small batch clothing for<br />the beautifully particular.</p></div><div className="footer-col"><span>Follow along</span><a href="https://instagram.com" target="_blank">Instagram ↗</a><a href="https://tiktok.com" target="_blank">TikTok ↗</a></div><div className="footer-col"><span>Get in touch</span><a href="https://wa.me/2340000000000" target="_blank">WhatsApp ↗</a><a href="mailto:hello@atelienia.com">Email ↗</a></div><div className="footer-bottom"><span>© 2026 {content.name}</span><span>Lagos, NG / UTC +01</span><span>Built for the next chapter.</span></div></footer>

      {editing && <div className="modal-backdrop" onClick={() => setEditing(false)}><section className="editor" onClick={(event) => event.stopPropagation()}><div className="editor-top"><div><p className="eyebrow">Studio / Content editor</p><h2>Shape your storefront.</h2></div><button className="close" onClick={() => setEditing(false)}>×</button></div><p className="editor-intro">These details update the public site instantly on this device. Connect a database later when you are ready for a team workspace.</p><label>Brand name<input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></label><label>Homepage tagline<input value={draft.tagline} onChange={(event) => setDraft({ ...draft, tagline: event.target.value })} /></label><label>Announcement bar<input value={draft.announcement} onChange={(event) => setDraft({ ...draft, announcement: event.target.value })} /></label><button className="button dark save" onClick={saveContent}>Save changes <span>↗</span></button></section></div>}
      {saved && <div className="saved-toast">Content saved ✓</div>}
    </main>
  );
}
