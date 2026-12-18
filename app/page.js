
const products = [
  {
    name: "3 Ply Corrugated Boxes",
    description: "Corrugated packaging for everyday shipping and storage.",
    image: "https://s.alicdn.com/@sc04/kf/H1770c2b6a9ed47649c0b8ebd9760475bp.png"
  },
  {
    name: "5 Ply Corrugated Boxes",
    description: "Multi-layer corrugated boxes for stronger packaging needs.",
    image: "https://i.ebayimg.com/images/g/fXYAAOSwXatk1kZz/s-l1200.jpg"
  },
  {
    name: "7 Ply Heavy Duty Boxes",
    description: "Heavy-duty corrugated packaging for demanding applications.",
    image: "https://s.alicdn.com/@sc04/kf/H1770c2b6a9ed47649c0b8ebd9760475bp.png"
  },
  {
    name: "Printed Corrugated Boxes",
    description: "Printed packaging solutions for product and brand presentation.",
    image: "https://images.aasaan.shop/stores/manikprintpack/products/product_images/ed364ea7/resized_1751612822382-1792w.webp"
  },
  {
    name: "Customized Packaging Boxes",
    description: "Packaging boxes designed around your product requirements.",
    image: "https://rudrapackind.com/Content/rudrapackind.com/Product/Productphoto/609164995a._Corrugated-Boxes4.jpg"
  },
  {
    name: "Liquor Bottle Corrugated Boxes",
    description: "Protective corrugated cartons designed for bottle transportation.",
    image: "https://m.media-amazon.com/images/I/71ifeyo1kmL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    name: "Multi-Bottle Packaging",
    description: "Corrugated cartons with multiple internal compartments.",
    image: "https://image.made-in-china.com/2f0j00TtAYqEQavJos/Brown-Kraft-24-Bottles-Cheap-Wine-Box.jpg"
  },
  {
    name: "Bottle Partitions & Dividers",
    description: "Internal corrugated partitions to separate bottles inside cartons.",
    image: "https://http2.mlstatic.com/D_NQ_NP_718248-MLM84956975770_052025-O.webp"
  },
  {
    name: "Heavy-Duty Liquor Cartons",
    description: "Strong corrugated cartons for secure bottle packaging and handling.",
    image: "https://cdn.awsli.com.br/2500x2500/162/162402/produto/47452115/066430bb53.jpg"
  }
];

const phone1 = "9389715508";
const phone2 = "8602741211";
const whatsapp = "https://wa.me/919389715508";
const email = "contact@kdzumanufacturing.online";

export default function Home() {
  return (
    <main>

      {/* HEADER */}
      <header className="site-header">
        <a href="#" className="brand">
          <img src="/logo.png" alt="KDZU Manufacturing Pvt. Ltd." />
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#locations">Our Locations</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="header-button"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Us
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">

          <h2 style={{
            fontSize: "clamp(30px, 4vw, 48px)",
            fontWeight: 800,
            marginBottom: "18px",
            color: "#ffffff"
          }}>
            KDZU MANUFACTURING PVT. LTD.
          </h2>

          <p className="eyebrow">
            CORRUGATED PACKAGING SOLUTIONS
          </p>

          <h1>
            Packaging Solutions Built Around Your Business
          </h1>

          <p>
            KDZU Manufacturing Pvt. Ltd. offers corrugated box and packaging
            solutions for businesses across different industries.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#products">
              Explore Products
            </a>

            <a className="button-outline" href="#contact">
              Request an Enquiry
            </a>
          </div>

        </div>
      </section>

      {/* ABOUT US */}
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

      {/* PRODUCTS */}
      <section className="products-section section" id="products">

        <div className="section-heading">
          <p className="eyebrow">OUR PRODUCTS</p>
          <h2>Corrugated Packaging Range</h2>
          <p>Explore our corrugated box and packaging categories.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>

              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
              />

              <div className="product-info">
                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <a
                  href={`${whatsapp}?text=${encodeURIComponent(
                    "Hello KDZU Manufacturing, I want to enquire about " + product.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire Now →
                </a>
              </div>

            </article>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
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

      {/* LOCATIONS */}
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

        {/* OFFICE PHOTOS */}
        <div style={{
          maxWidth: "1100px",
          margin: "45px auto 35px",
          padding: "0 15px",
          textAlign: "center"
        }}>

          <h2 style={{
            color: "#173B70",
            fontSize: "28px",
            marginBottom: "25px"
          }}>
            Office
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "22px",
            alignItems: "stretch"
          }}>

            <img
              src="/office1.jpeg"
              alt="KDZU Manufacturing Office View 1"
              loading="lazy"
              style={{
                width: "100%",
                height: "350px",
                objectFit: "cover",
                border: "4px solid #173B70",
                borderRadius: "14px",
                padding: "5px",
                boxSizing: "border-box",
                background: "#ffffff"
              }}
            />

            <img
              src="/office2.jpeg"
              alt="KDZU Manufacturing Office View 2"
              loading="lazy"
              style={{
                width: "100%",
                height: "350px",
                objectFit: "cover",
                border: "4px solid #173B70",
                borderRadius: "14px",
                padding: "5px",
                boxSizing: "border-box",
                background: "#ffffff"
              }}
            />

          </div>
        </div>

        {/* MOBILE PHOTO RESPONSIVE STYLE */}
        <style>{`
          @media (max-width: 600px) {
            .locations img[alt^="KDZU Manufacturing Office"] {
              height: 230px !important;
            }
          }
        `}</style>

        {/* OUR DIRECTORS */}
        <div style={{
          maxWidth: "900px",
          margin: "40px auto 10px",
          padding: "0 15px",
          textAlign: "center"
        }}>

          <p className="eyebrow">
            OUR LEADERSHIP
          </p>

          <h2 style={{
            color: "#173B70",
            marginBottom: "25px"
          }}>
            Our Directors
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px"
          }}>

            <div style={{
              background: "#f2f6fa",
              border: "2px solid #173B70",
              borderRadius: "12px",
              padding: "25px 15px"
            }}>

              <h3 style={{
                color: "#173B70",
                margin: 0
              }}>
                Shivam Bhadauriya
              </h3>

              <p style={{ marginBottom: 0 }}>
                Director
              </p>

            </div>

            <div style={{
              background: "#f2f6fa",
              border: "2px solid #173B70",
              borderRadius: "12px",
              padding: "25px 15px"
            }}>

              <h3 style={{
                color: "#173B70",
                margin: 0
              }}>
                Krishnapal Singh Sengar
              </h3>

              <p style={{ marginBottom: 0 }}>
                Director
              </p>

            </div>

          </div>
        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section section" id="contact">

        <p className="eyebrow">GET IN TOUCH</p>

        <h2>
          Discuss Your Packaging Requirements
        </h2>

        <p>
          Contact KDZU Manufacturing Pvt. Ltd. for product enquiries.
        </p>

        <div className="contact-details">

          <a href={`tel:${phone1}`}>
            Mobile 1: {phone1}
          </a>

          <a href={`tel:${phone2}`}>
            Mobile 2: {phone2}
          </a>

          <a href={`mailto:${email}`}>
            Email: {email}
          </a>

        </div>

        <a
          className="button-primary"
          href={`${whatsapp}?text=${encodeURIComponent(
            "Hello KDZU Manufacturing, I want to enquire about your packaging products."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Us on WhatsApp
        </a>

      </section>

      {/* FOOTER */}
      <footer className="site-footer">

        <p>
          © {new Date().getFullYear()} KDZU Manufacturing Pvt. Ltd.
          All rights reserved.
        </p>

        <p>
          Corrugated Box Manufacturing & Packaging Solutions
        </p>

      </footer>

    </main>
  );
}
