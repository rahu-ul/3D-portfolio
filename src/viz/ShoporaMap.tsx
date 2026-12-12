/** Layered system map for Shopora. Plain HTML so it reflows cleanly on phones. */
const COMMERCE = ['JWT in HTTP-only cookies', 'Role-based access control', 'Admin panel', 'Stripe checkout', 'Inventory sync', 'Nodemailer emails', 'Socket.IO order tracking']
const AI = ['RAG shopping assistant', 'Semantic search + keyword fallback', 'Review summarizer', 'Content-based recommendations', 'Product buying assistant', 'Product comparison (2–3 items)']

export function ShoporaMap() {
  return (
    <div className="viz smap">
      <div className="smap__band">
        <p className="smap__tag mono">Client · Vercel</p>
        <p className="smap__name">React + Redux Toolkit storefront</p>
      </div>
      <div className="smap__arrow" aria-hidden="true" />
      <div className="smap__services">
        <section className="smap__box" aria-label="Commerce API">
          <p className="smap__tag mono">Commerce API · Node.js + Express · Render</p>
          <ul>
            {COMMERCE.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
        <section className="smap__box smap__box--ai" aria-label="AI service">
          <p className="smap__tag mono">AI service · FastAPI · Render</p>
          <ul>
            {AI.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      </div>
      <div className="smap__arrow" aria-hidden="true" />
      <div className="smap__band smap__band--data">
        <p className="smap__tag mono">Data and providers</p>
        <p className="smap__name">MongoDB Atlas · ChromaDB · Gemini · Stripe · Cloudinary</p>
      </div>
    </div>
  )
}
