import React, { useState } from "react";

// ConfortTech - Single-file React prototype
// Tailwind CSS assumed for styling.
// Default export is a single React component ready to drop into a Vite/CRA app.

const SAMPLE_PRODUCTS = [
  {
    id: "lumbar-basic",
    category: "Coixins lumbars",
    name: "Lumbar Bàsic",
    price: 25.99,
    short: "Suport ergonòmic per a la zona lumbar.",
    desc:
      "Escuma viscoelàstica d'alta densitat amb funda transpirable i extraïble. Ideal per a estudiants, oficina o cotxe.",
    variants: ["Bàsic", "Advance", "Protech"],
  },
  {
    id: "cervi-protech",
    category: "Coixins cervicals",
    name: "CerviProtech",
    price: 75.99,
    short: "Coixí cervical d'alta gamma amb tecnologia avançada.",
    desc:
      "Escuma viscoelàstica que s'adapta perfectament, oferint suport ergonòmic i màxim confort amb sensors opcionals.",
    variants: ["Bàsic", "Advance", "Protech"],
  },
  {
    id: "gluti-protech",
    category: "Coixins de seient",
    name: "GlutiProtech",
    price: 69.99,
    short: "Coixí de seient amb distribució òptima del pes.",
    desc:
      "Material anti-pressió que afavoreix la circulació i evita molèsties després d'hores assegut.",
    variants: ["Bàsic", "Advance", "Protech"],
  },
  {
    id: "hand-basic",
    category: "Coixins de mans",
    name: "HandBàsic",
    price: 14.99,
    short: "Compacte i lleuger, ideal per suportar les mans.",
    desc: "Disseny compacte i ergonòmic per a ús diari davant d'ordinadors.",
    variants: ["Bàsic", "Advance", "Protech"],
  },
];

function IconLogo({ size = 44 }) {
  return (
    <div className="flex items-center gap-3">
      <div
        style={{ width: size, height: size, borderRadius: 10 }}
        className="bg-[#0f2b44] flex items-center justify-center p-2"
      >
        <div className="w-full h-full flex items-center justify-center">
          <svg viewBox="0 0 64 64" width="80%" height="80%" fill="none">
            <rect x="2" y="4" width="56" height="56" rx="8" fill="#83b6c9" />
            <path d="M40 26c4 0 8 6 12 6" stroke="#4fb24f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M40 34c6 0 8 8 12 8" stroke="#2ca24a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div>
        <div className="text-xl font-semibold text-slate-900">Confort Tech</div>
      </div>
    </div>
  );
}

function TopNav({ title, onBack }) {
  return (
    <div className="flex items-center gap-3 p-4 border-b bg-white">
      {onBack ? (
        <button onClick={onBack} className="text-slate-600">←</button>
      ) : (
        <div style={{ width: 18 }} />
      )}
      <div className="flex-1 text-center font-medium text-slate-800">{title}</div>
      <div style={{ width: 18 }} />
    </div>
  );
}

export default function ConfortTechApp() {
  const [route, setRoute] = useState("home");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);

  function addToCart(product, variant = null) {
    setCart((c) => {
      const copy = [...c];
      copy.push({ ...product, variant });
      return copy;
    });
  }

  function removeFromCart(index) {
    setCart((c) => c.filter((_, i) => i !== index));
  }

  function total() {
    return cart.reduce((s, p) => s + (p.price || 0), 0).toFixed(2);
  }

  function openProduct(p) {
    setSelected(p);
    setRoute("product");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 max-w-md mx-auto">
      <div className="shadow-lg rounded-2xl overflow-hidden">
        <div className="bg-white">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-md p-1 bg-white">
                <IconLogo size={38} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRoute("cart")}
                aria-label="Carret"
                className="px-3 py-2 rounded-md bg-emerald-600 text-white text-sm"
              >
                Carret ({cart.length})
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white">
          {route === "home" && (
            <Home onExplore={() => setRoute("catalog")} onAbout={() => setRoute("about")} />
          )}

          {route === "about" && (
            <div>
              <TopNav title="Qui som" onBack={() => setRoute("home")} />
              <About />
            </div>
          )}

          {route === "values" && (
            <div>
              <TopNav title="Valors" onBack={() => setRoute("home")} />
              <Values />
            </div>
          )}

          {route === "catalog" && (
            <div>
              <TopNav title="Catàleg productes" onBack={() => setRoute("home")} />
              <Catalog products={SAMPLE_PRODUCTS} onOpen={openProduct} />
            </div>
          )}

          {route === "product" && selected && (
            <div>
              <TopNav title={selected.name} onBack={() => setRoute("catalog")} />
              <ProductDetail product={selected} onAdd={addToCart} />
            </div>
          )}

          {route === "cart" && (
            <div>
              <TopNav title="Carret" onBack={() => setRoute("home")} />
              <Cart items={cart} onRemove={removeFromCart} total={total()} onCheckout={() => setRoute("checkout")} />
            </div>
          )}

          {route === "checkout" && (
            <div>
              <TopNav title="Finalitzar compra" onBack={() => setRoute("cart")} />
              <Checkout total={total()} onDone={() => { setCart([]); setRoute("done"); }} />
            </div>
          )}

          {route === "contact" && (
            <div>
              <TopNav title="Contacte / Suport" onBack={() => setRoute("home")} />
              <Contact />
            </div>
          )}

          {route === "done" && (
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Compra finalitzada</h3>
              <p className="text-slate-600 mb-4">Gràcies per confiar en Confort Tech. Rebràs un correu de confirmació.</p>
              <button className="px-4 py-2 bg-sky-600 text-white rounded-md" onClick={() => setRoute("home")}>Tornar a l'inici</button>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t">
          <nav className="flex justify-around">
            <button onClick={() => setRoute("home")} className={`text-sm ${route==='home' ? 'text-sky-700 font-semibold' : 'text-slate-500'}`}>Inici</button>
            <button onClick={() => setRoute("catalog")} className={`text-sm ${route==='catalog' ? 'text-sky-700 font-semibold' : 'text-slate-500'}`}>Catàleg</button>
            <button onClick={() => setRoute("contact")} className={`text-sm ${route==='contact' ? 'text-sky-700 font-semibold' : 'text-slate-500'}`}>Contacte</button>
            <button onClick={() => setRoute("values")} className={`text-sm ${route==='values' ? 'text-sky-700 font-semibold' : 'text-slate-500'}`}>Valors</button>
          </nav>
        </div>
      </div>
    </div>
  );
}

function Home({ onExplore, onAbout }) {
  return (
    <div className="p-4">
      <div className="rounded-xl p-6 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-md">
        <h1 className="text-2xl font-bold mb-2">Reinventa el teu confort amb</h1>
        <div className="text-3xl font-extrabold text-sky-300 mb-4">Confort Tech</div>
        <p className="text-slate-200 mb-4">Coixins ergonòmics intel·ligents per millorar la teva postura i benestar.</p>
        <div className="flex gap-3">
          <button onClick={onExplore} className="bg-sky-300 text-slate-900 px-4 py-2 rounded-md font-semibold">Explora productes</button>
          <button onClick={onAbout} className="bg-white/10 text-white px-4 py-2 rounded-md">Qui som?</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <InfoCard title="Sostenibilitat" text="Packaging ecològic i materials responsables." />
        <InfoCard title="Tecnologia" text="Sensors de postura i calefacció suau opcional." />
        <InfoCard title="Qualitat" text="Escuma viscoelàstica d'alta densitat." />
        <InfoCard title="Suport" text="Atenció al client i garantia de qualitat." />
      </div>
    </div>
  );
}

function InfoCard({ title, text }) {
  return (
    <div className="p-3 rounded-lg bg-white border">
      <div className="font-semibold mb-1">{title}</div>
      <div className="text-sm text-slate-600">{text}</div>
    </div>
  );
}

function About() {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-2">Qui som</h3>
      <p className="text-slate-600 mb-3">
        A <strong>Confort Tech</strong> unim ergonomia i tecnologia per crear coixins intel·ligents que milloren la teva postura i el teu benestar diari.
      </p>
      <p className="text-slate-600 mb-3">Creiem en un confort sostenible, dissenyat per cuidar-te mentre estudies, treballes o descanses.</p>
      <button className="px-4 py-2 bg-sky-600 text-white rounded-md" onClick={() => alert('Més informació próximament')}>Més informació</button>
    </div>
  );
}

function Values() {
  const vals = ["Innovació", "Benestar", "Sostenibilitat", "Proximitat", "Qualitat"];
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-3">Valors ConfortTech</h3>
      <div className="flex flex-wrap gap-2">
        {vals.map((v) => (
          <span key={v} className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-sm">{v}</span>
        ))}
      </div>
      <div className="mt-4 p-3 bg-white border rounded-md">Packaging ecològic, disseny minimalista i materials reciclables.</div>
    </div>
  );
}

function Catalog({ products, onOpen }) {
  const categories = [...new Set(products.map((p) => p.category))];
  const [filter, setFilter] = useState(categories[0]);

  return (
    <div className="p-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={`text-sm px-3 py-2 rounded-full ${filter===c ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3">
        {products.filter(p => p.category===filter).map((p) => (
          <div key={p.id} className="p-3 bg-white border rounded-lg flex items-center gap-3">
            <div className="w-20 h-20 rounded-md bg-slate-100 flex items-center justify-center">📦</div>
            <div className="flex-1">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-slate-600">{p.short}</div>
              <div className="mt-2 flex items-center gap-2">
                <div className="text-sm font-semibold">{p.price}€</div>
                <button onClick={() => onOpen(p)} className="ml-auto text-sm px-3 py-1 rounded-md bg-sky-100 text-sky-700">Veure detalls</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetail({ product, onAdd }) {
  const [variant, setVariant] = useState(product.variants[0]);
  return (
    <div className="p-4">
      <div className="bg-white border rounded-lg p-4">
        <div className="w-full h-48 rounded-md bg-slate-100 mb-4 flex items-center justify-center">🛋️</div>
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-slate-600 mt-2">{product.desc}</p>
        <div className="mt-3">
          <div className="text-sm text-slate-600 mb-2">Gama</div>
          <div className="flex gap-2">
            {product.variants.map((v) => (
              <button key={v} onClick={() => setVariant(v)} className={`px-3 py-1 rounded-md border ${variant===v ? 'bg-sky-600 text-white' : 'bg-white text-slate-700'}`}>{v}</button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="text-2xl font-bold">{product.price}€</div>
          <button onClick={() => onAdd(product, variant)} className="ml-auto px-4 py-2 bg-emerald-600 text-white rounded-md">Afegir al carret</button>
        </div>
      </div>
    </div>
  );
}

function Cart({ items, onRemove, total, onCheckout }) {
  return (
    <div className="p-4">
      <div className="space-y-3">
        {items.length===0 && <div className="text-slate-600">El teu carret està buit.</div>}
        {items.map((it, i) => (
          <div key={i} className="p-3 bg-white border rounded-lg flex items-center gap-3">
            <div className="w-14 h-14 rounded-md bg-slate-100 flex items-center justify-center">📦</div>
            <div className="flex-1">
              <div className="font-semibold">{it.name} <span className="text-slate-500 text-sm">({it.variant})</span></div>
              <div className="text-slate-600 text-sm">{it.price}€</div>
            </div>
            <button onClick={() => onRemove(i)} className="text-sm text-rose-600">Eliminar</button>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-white border rounded-lg">
        <div className="flex justify-between mb-2"><div className="text-slate-600">Total</div><div className="font-semibold">{total}€</div></div>
        <button onClick={onCheckout} className="w-full px-4 py-2 bg-sky-600 text-white rounded-md">Finalitzar comanda</button>
      </div>
    </div>
  );
}

function Checkout({ total, onDone }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function submit() {
    // In real app: call backend / payment
    alert(`Compra per ${name} registrada. Total: ${total}€`);
    onDone();
  }

  return (
    <div className="p-4">
      <div className="bg-white border rounded-lg p-4 space-y-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom complet" className="w-full p-2 border rounded-md" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correu electrònic" className="w-full p-2 border rounded-md" />
        <div className="flex justify-between items-center">
          <div>Total</div>
          <div className="font-semibold">{total}€</div>
        </div>
        <button onClick={submit} className="w-full px-4 py-2 bg-emerald-600 text-white rounded-md">Pagar i confirmar</button>
      </div>
    </div>
  );
}

function Contact() {
  const [msg, setMsg] = useState("");
  return (
    <div className="p-4">
      <div className="bg-white border rounded-lg p-4 space-y-3">
        <input placeholder="Nom" className="w-full p-2 border rounded-md" />
        <input placeholder="Correu electrònic" className="w-full p-2 border rounded-md" />
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Missatge" className="w-full p-2 border rounded-md h-24" />
        <button onClick={() => alert('Missatge enviat. Responderem aviat.')} className="w-full px-4 py-2 bg-sky-600 text-white rounded-md">Enviar</button>
      </div>

      <div className="mt-4 text-slate-600 text-sm">El teu confort és la nostra prioritat.</div>
    </div>
  );
}
