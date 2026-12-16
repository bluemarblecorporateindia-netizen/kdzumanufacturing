
const products = [
  {
    name: "3 Ply Corrugated Boxes",
    description: "Corrugated packaging for everyday shipping and storage.",
    image: "https://images.unsplash.com/photo-1607166452427-7e4477079cb9?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "5 Ply Corrugated Boxes",
    description: "Multi-layer corrugated boxes for stronger packaging needs.",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "7 Ply Heavy Duty Boxes",
    description: "Heavy-duty corrugated packaging for demanding applications.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Printed Corrugated Boxes",
    description: "Printed packaging solutions for product and brand presentation.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Customized Packaging Boxes",
    description: "Packaging boxes designed around your product requirements.",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Liquor Bottle Corrugated Boxes",
    description: "Corrugated packaging solutions for bottle transportation.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Multi-Bottle Packaging",
    description: "Corrugated cartons for multiple-bottle packaging.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Bottle Partitions & Dividers",
    description: "Internal corrugated partitions to separate bottles in cartons.",
    image: "https://images.unsplash.com/photo-1607622750671-6cd9a99eabd8?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Heavy-Duty Liquor Cartons",
    description: "Corrugated cartons for bottle packaging and handling.",
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=900&q=85"
  }
];

const phone = "9575907557";
const email = "md@kdzumanufacturing.online";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#" className="brand">
          <img src="/KDZU%20Manufacturing%20Logo%20on%20White.png" alt="KDZU Manufacturing Pvt. Ltd." />
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#locations">Our Locations</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-button" href={`tel:${phone}`}>
          Call Us
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">CORRUGATED PACKAGING SOLUTIONS</p>
          <h1>Packaging Solutions Built Around Your Business</h1>
          <p>
            KDZU Manufacturing Pvt. Ltd. offers corrugated box and packaging
            solutions for businesses across different industries.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#products">Explore Products</a>
            <a className="button-outline" href="#contact">Request an Enquiry</a>
          </div>
        </div>
      </section>

      <section className="intro section" id="about">
        <p className="eyebrow">ABOUT KDZU</p>
        <h2>KDZU Manufacturing Pvt. Ltd.</h2>
        <p>
          We are a manufacturing company focused on corrugated boxes and
          packaging solutions. Our product range includes standard,
          printed, customized and bottle-packaging corrugated cartons.
          We work with businesses to understand their packaging requirements
          and discuss suitable solutions.
        </p>
      </section>

      <section className="products-section section" id="products">
        <div className="section-heading">
          <p className="eyebrow">OUR PRODUCTS</p>
          <h2>Corrugated Packaging Range</h2>
          <p>Explore our corrugated box and packaging categories.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <a href={`mailto:${email}?subject=${encodeURIComponent(
                  "Product Enquiry - " + product.name
                )}`}>
                  Enquire Now →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="industries section">
        <p className="eyebrow">PACKAGING APPLICATIONS</p>
        <h2>Serving Diverse Packaging Requirements</h2>
        <div className="industry-list">
          <span>Manufacturing</span>
          <span>Industrial Products</span>
          <span>Beverage Packaging</span>
          <span>Liquor Bottle Packaging</span>
          <span>Distribution & Logistics</span>
          <span>E-commerce</span>
        </div>
      </section>

      <section className="locations section" id="locations">
        <p className="eyebrow">OUR PRESENCE</p>
        <h2>Office & Manufacturing Unit</h2>

        <div className="location-grid">
          <article className="location-card">
            <h3>Branch Office – Indore</h3>
            <p>
              605, Atulya IT Park,<br />
              Khandwa Road, IT Park Square,<br />
              Indore, Madhya Pradesh – 452001
            </p>
          </article>

          <article className="location-card">
            <h3>Manufacturing Unit – Unnao</h3>
            <p>
              F-34, Site No. 1,<br />
              Unnao UPSIDC 1,<br />
              Unnao, Uttar Pradesh – 209801
            </p>
          </article>
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2>Discuss Your Packaging Requirements</h2>
        <p>Contact KDZU Manufacturing Pvt. Ltd. for product enquiries.</p>
        <div className="contact-details">
          <a href={`tel:${phone}`}>Phone: {phone}</a>
          <a href={`mailto:${email}`}>Email: {email}</a>
        </div>
        <a className="button-primary" href={`mailto:${email}?subject=Packaging%20Enquiry`}>
          Send an Enquiry
        </a>
      </section>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} KDZU Manufacturing Pvt. Ltd. All rights reserved.</p>
        <p>Corrugated Box Manufacturing & Packaging Solutions</p>
      </footer>
    </main>
  );
}
