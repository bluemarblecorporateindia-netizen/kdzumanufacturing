
const products = [
  {
    name: "3 Ply Corrugated Boxes",
    desc: "Reliable packaging for lightweight products and everyday shipping.",
    image: "https://images.unsplash.com/photo-1607166452427-7e4477079cb9?w=900"
  },
  {
    name: "5 Ply Corrugated Boxes",
    desc: "Strong protective cartons for industrial and commercial packaging.",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900"
  },
  {
    name: "7 Ply Heavy Duty Boxes",
    desc: "Heavy-duty packaging solutions for demanding transportation.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900"
  },
  {
    name: "Printed Corrugated Boxes",
    desc: "Custom printed cartons that represent your brand.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900"
  },
  {
    name: "Liquor Bottle Corrugated Boxes",
    desc: "Protective cartons designed for safe bottle transportation.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900"
  },
  {
    name: "Bottle Partitions & Dividers",
    desc: "Individual compartments for safer multi-bottle packaging.",
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=900"
  }
];

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a className="logo" href="#">KDZU<span>.</span></a>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#industries">Industries</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="navButton" href="#contact">Get A Quote ↗</a>
      </header>

      <section className="hero" id="home">
        <div className="heroContent">
          <p className="eyebrow">CORRUGATED PACKAGING SOLUTIONS</p>
          <h1>Packaging Strength.<br/><span>Business Confidence.</span></h1>
          <p>
            Reliable corrugated packaging solutions for modern
            industries, businesses and supply chains.
          </p>
          <a className="goldButton" href="#products">Explore Our Products ↗</a>
        </div>
        <div className="heroTag">ENGINEERED FOR PROTECTION</div>
      </section>

      <section className="intro section" id="about">
        <p className="eyebrow">WELCOME TO KDZU</p>
        <h2>Packaging Solutions Built Around Your Business</h2>
        <p>
          KDZU Manufacturing Pvt. Ltd. focuses on corrugated
          packaging solutions designed to support product safety,
          transportation and business requirements.
        </p>
      </section>

      <section className="products section" id="products">
        <p className="eyebrow">WHAT WE MANUFACTURE</p>
        <h2>Our Packaging Products</h2>
        <p className="sectionText">
          Corrugated packaging solutions for different product
          categories and industrial applications.
        </p>

        <div className="productGrid">
          {products.map((product) => (
            <article className="productCard" key={product.name}>
              <img src={product.image} alt={product.name}/>
              <div className="productInfo">
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <a href="#contact">Enquire Now ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="industries section" id="industries">
        <p className="eyebrow">INDUSTRIES WE SERVE</p>
        <h2>Packaging Across Industries</h2>
        <div className="industryGrid">
          <div>Manufacturing</div>
          <div>Food & Beverage</div>
          <div>Liquor & Wine Bottling</div>
          <div>Consumer Goods</div>
          <div>E-Commerce</div>
          <div>Industrial Supply</div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">LET'S WORK TOGETHER</p>
        <h2>Looking For Reliable Packaging?</h2>
        <p>Contact KDZU Manufacturing for your packaging requirements.</p>
        <a className="goldButton" href="mailto:kdzumanufacturing@gmail.com">
          Send An Enquiry ↗
        </a>
        <div className="contactDetails">
          <p><b>Email:</b> kdzumanufacturing@gmail.com</p>
          <p><b>Phone:</b> 9389715508 / 8602741211</p>
          <p><b>Branch Office:</b> 605, Atulya IT Park, Khandwa Road, Indore, MP - 452001</p>
          <p><b>Factory:</b> F-34, Site No. 1, Unnao UPSIDC 1, Unnao, UP - 209801</p>
        </div>
      </section>

      <footer>
        <a className="logo" href="#">KDZU<span>.</span></a>
        <p>© {new Date().getFullYear()} KDZU Manufacturing Pvt. Ltd. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
