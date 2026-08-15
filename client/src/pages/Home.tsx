/* D'Fit Editorial Marsala — página pública: composição assimétrica, tipografia de moda e interações curtas. */
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Instagram,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  X,
} from "lucide-react";

const WHATSAPP = "https://wa.me/5542998619798";
const INSTAGRAM = "https://instagram.com/dfitstore_";

const categories = [
  { name: "Macacões", caption: "Uma peça, presença inteira.", tone: "marsala", image: "/manus-storage/real-look-front_afec7335.jpg" },
  { name: "Conjuntos", caption: "Coordene seu ritmo.", tone: "sand", image: "/manus-storage/real-look-back_ff931edb.jpg" },
  { name: "Jaquetas", caption: "Camadas para ir além.", tone: "blush", image: "/manus-storage/real-jacket_a41bb572.jpg" },
  { name: "Tops", caption: "Suporte que acompanha.", tone: "ink", image: "/manus-storage/real-look-side_86ad39e7.jpg" },
  { name: "Leggings", caption: "Cós alto, liberdade real.", tone: "wine", image: "/manus-storage/real-hero-marsala_78e6edd9.jpg" },
];

const products = [
  {
    name: "Conjunto Marsala",
    category: "Conjunto · Cós alto",
    price: "Consultar",
    image: "/manus-storage/real-look-front_afec7335.jpg",
    color: "Vinho D’Fit",
  },
  {
    name: "Look Vinho",
    category: "Look · Movimento",
    price: "Consultar",
    image: "/manus-storage/real-look-back_ff931edb.jpg",
    color: "Marsala profundo",
  },
  {
    name: "Jaqueta Soft Marsala",
    category: "Jaqueta · Camada leve",
    price: "Consultar",
    image: "/manus-storage/real-look-side_86ad39e7.jpg",
    color: "Vinho e rose",
  },
];

function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <a href="#top" aria-label="D'Fit Store — voltar ao início" className="brand-mark">
      <span className={`brand-seal ${small ? "brand-seal--small" : ""}`}>
        <span className="brand-leaf">◒</span>
      </span>
      <span className="brand-wordmark">
        <strong>D’Fit</strong>
        <small>STORE</small>
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [expanded, setExpanded] = useState<number | null>(null);
  const filterOptions = ["Todos", "Macacões", "Conjuntos", "Jaquetas"];
  const categoryKey = activeCategory === "Macacões" ? "macacão" : activeCategory === "Conjuntos" ? "conjunto" : activeCategory === "Jaquetas" ? "jaqueta" : "";
  const visibleProducts = activeCategory === "Todos" ? products : products.filter((product) => product.category.toLowerCase().includes(categoryKey));

  return (
    <main id="top" className="site-shell">
      <div className="top-strip">
        <span>Envios para todo o Brasil</span>
        <span className="top-strip-dot" />
        <span>Conforto, estilo e performance para mulheres reais.</span>
        <a href={WHATSAPP} target="_blank" rel="noreferrer">Fale com a gente <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <BrandMark />
          <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}>
            <a href="#colecao" onClick={() => setMenuOpen(false)}>Coleção</a>
            <a href="#categorias" onClick={() => setMenuOpen(false)}>Categorias</a>
            <a href="#manifesto" onClick={() => setMenuOpen(false)}>Sobre nós</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Instagram <ArrowUpRight size={13} /></a>
          </nav>
          <a className="header-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={17} /> <span>Atendimento</span></a>
        </div>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> Nova coleção · 2025</div>
          <h1 id="hero-title">Vista o ritmo<br /><em>que já existe</em><br />em você.</h1>
          <p>Peças que valorizam sua presença — no treino, na rua e em todos os lugares onde você decide chegar.</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#colecao">Explorar coleção <ArrowUpRight size={17} /></a>
            <a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Comprar pelo WhatsApp <ChevronRight size={16} /></a>
          </div>
          <div className="hero-note"><span className="note-number">01</span><span className="note-line" /><span>Activewear feito para acompanhar<br />a sua vida real.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap"><img src="/manus-storage/real-hero-marsala_78e6edd9.jpg" alt="Mulher usando conjunto fitness marsala da D’Fit Store" /></div>
          <div className="hero-stamp"><img src="/manus-storage/dfit-monogram_2cb6bc52.png" alt="" /><span>D’FIT<br />MOTION</span></div>
          <div className="hero-coordinate">PR 25°25’ · BRASIL<br /><span>WOMEN IN MOTION</span></div>
        </div>
      </section>

      <section className="marquee-band" aria-label="Manifesto D'Fit">
        <div className="marquee-track"><span>CONFORTO</span><i>✦</i><span>ESTILO</span><i>✦</i><span>PERFORMANCE</span><i>✦</i><span>CONFORTO</span><i>✦</i><span>ESTILO</span><i>✦</i></div>
      </section>

      <section id="categorias" className="category-section content-section">
        <div className="section-heading section-heading--split">
          <div><div className="eyebrow"><span className="eyebrow-line" /> Escolha seu movimento</div><h2>Feito para o seu<br /><em>agora.</em></h2></div>
          <p>Do primeiro café ao último treino. Encontre a modelagem, a textura e a energia que combinam com seu dia.</p>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a href="#colecao" className={`category-card category-card--${category.tone}`} key={category.name} onClick={() => setActiveCategory(category.name)} style={{ backgroundImage: `linear-gradient(180deg, rgba(27, 8, 12, .05), rgba(27, 8, 12, .72)), url(${category.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
              <span className="category-index">0{index + 1}</span><span className="category-arrow"><ArrowUpRight size={20} /></span>
              <div><h3>{category.name}</h3><p>{category.caption}</p></div>
            </a>
          ))}
        </div>
      </section>

      <section id="colecao" className="collection-section content-section">
        <div className="section-heading section-heading--products"><div><div className="eyebrow"><span className="eyebrow-line" /> Curadoria D’Fit</div><h2>Peças que<br /><em>ficam com você.</em></h2></div><a href={WHATSAPP} target="_blank" rel="noreferrer" className="text-link">Quero ver mais peças <ArrowUpRight size={16} /></a></div>
        <div className="filter-row" role="tablist" aria-label="Filtrar produtos">
          {filterOptions.map((option) => <button key={option} className={activeCategory === option ? "filter-button filter-button--active" : "filter-button"} onClick={() => setActiveCategory(option)}>{option}</button>)}
        </div>
        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <article className={`product-card ${expanded === index ? "product-card--expanded" : ""}`} key={product.name}>
              <button className="product-image-button" onClick={() => setExpanded(expanded === index ? null : index)} aria-label={`Ver detalhes de ${product.name}`}><img src={product.image} alt={`${product.name}, ${product.color}`} /><span className="product-plus">{expanded === index ? <Minus size={18} /> : <Plus size={18} />}</span><span className="product-label">{index === 0 ? "Novo" : "D’Fit essential"}</span></button>
              <div className="product-meta"><div><p>{product.category}</p><h3>{product.name}</h3></div><strong>{product.price}</strong></div>
              {expanded === index && <div className="product-detail"><span>{product.color}</span><a href={WHATSAPP} target="_blank" rel="noreferrer">Consultar tamanhos <ArrowUpRight size={14} /></a></div>}
            </article>
          ))}
        </div>
      </section>

      <section id="manifesto" className="manifesto-section">
        <div className="manifesto-aside"><span>02</span><div className="vertical-rule" /><span>ESSÊNCIA</span></div>
        <div className="manifesto-copy"><div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> Sobre a D’Fit</div><h2>Não é sobre<br /><em>parecer forte.</em></h2><p>É sobre se sentir em casa no próprio corpo. A D’Fit nasceu para criar roupas que respeitam o seu movimento, abraçam sua rotina e deixam espaço para você ser exatamente quem é.</p><a className="button button--light" href={INSTAGRAM} target="_blank" rel="noreferrer">Conheça nosso universo <Instagram size={16} /></a></div>
        <div className="manifesto-mark"><img src="/manus-storage/dfit-monogram_2cb6bc52.png" alt="" /><span>CONFORTO<br />QUE SE MOVE</span></div>
      </section>

      <section className="community-section content-section">
        <div className="community-title"><div className="eyebrow"><span className="eyebrow-line" /> Da nossa comunidade</div><h2>Mulheres reais.<br /><em>Movimentos reais.</em></h2><p>Acompanhe a D’Fit no Instagram e compartilhe seu look com a gente.</p><a className="text-link" href={INSTAGRAM} target="_blank" rel="noreferrer">@dfitstore_ <ArrowUpRight size={16} /></a></div>
        <div className="community-grid"><div className="community-tile community-tile--wine"><span>Seu corpo,<br />seu tempo.</span><small>#DFITWOMEN</small></div><div className="community-tile community-tile--sand"><span>Vista o<br /><em>seu agora.</em></span><small>ACTIVE / EVERYDAY</small></div><div className="community-tile community-tile--outline"><span className="community-monogram">◒</span><small>MARCA COM PRESENÇA</small></div></div>
      </section>

      <section className="closing-cta"><div className="closing-number">03</div><div><div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> Comece por você</div><h2>Seu próximo look<br /><em>começa aqui.</em></h2></div><a className="button button--light" href={WHATSAPP} target="_blank" rel="noreferrer">Falar com a D’Fit <MessageCircle size={17} /></a></section>

      <footer className="site-footer"><div className="footer-main"><BrandMark small /><p>Conforto, estilo e performance<br />para mulheres reais.</p><div className="footer-links"><div><span>Explore</span><a href="#colecao">Coleção</a><a href="#categorias">Categorias</a><a href="#manifesto">Sobre nós</a></div><div><span>Conecte</span><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12} /></a><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12} /></a></div></div></div><div className="footer-bottom"><span>© 2025 D’Fit Store</span><span>Feito para o movimento de mulheres reais.</span><a href="#top" aria-label="Voltar ao início"><ArrowUp size={16} /></a></div></footer>
      <a className="whatsapp-float" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Falar com a D'Fit pelo WhatsApp"><MessageCircle size={24} /><span>Fale com a gente</span></a>
    </main>
  );
}
