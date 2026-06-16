import './App.css'

function App() {
  return (
    <div className="page">
      <header className="navbar">
        <h1>Nova Licencias</h1>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section id="inicio" className="hero">
        <h2>Licencias digitales originales con entrega rápida</h2>
        <p>
          Compra licencias digitales de forma rápida, segura y con atención personalizada.
        </p>

        <a
          className="btn"
          href="https://wa.me/51933144900"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </section>

      <section id="productos" className="productos">
        <h2>Catálogo de productos</h2>

        <div className="grid">
          <div className="card">
            <h3>Windows 11 Pro</h3>
            <p>Licencia digital para activación de Windows.</p>
            <strong>S/ 49.90</strong>
            <a
  className="buy"
  href="https://wa.me/51933144900?text=Hola,%20quiero%20comprar%20Windows%2011%20Pro"
  target="_blank"
  rel="noopener noreferrer"
>
  Comprar
</a>
          </div>

          <div className="card">
            <h3>Microsoft Office</h3>
            <p>Licencia digital para Word, Excel y PowerPoint.</p>
            <strong>S/ 59.90</strong>
            <a
  className="buy"
  href="https://wa.me/51933144900?text=Hola,%20quiero%20comprar%20Microsoft%20Office"
  target="_blank"
  rel="noopener noreferrer"
>
  Comprar
</a>
          </div>

          <div className="card">
            <h3>Antivirus Premium</h3>
            <p>Protección digital para computadora personal o negocio.</p>
            <strong>S/ 39.90</strong>
            <a
  className="buy"
  href="https://wa.me/51933144900?text=Hola,%20quiero%20comprar%20Antivirus%20Premium"
  target="_blank"
  rel="noopener noreferrer"
>
  Comprar
</a>
          </div>
        </div>
      </section>

      <section className="info">
        <h2>¿Por qué comprar aquí?</h2>
        <p>Entrega digital, soporte de instalación y atención directa por WhatsApp.</p>
      </section>

      <section className="info">
  <h2>Términos y condiciones</h2>
  <p>
    Todas las licencias ofrecidas son digitales y deben corresponder a productos legítimos.
    La entrega se realiza por WhatsApp o correo electrónico. No se comercializan cracks,
    activadores ni software no autorizado.
  </p>
</section>
      <footer id="contacto">
        <p>Correo: dadelcastillor@gmail.com</p>
        <p>© 2026 Licencias Digitales. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export default App