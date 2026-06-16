import { useState, useEffect } from "react"
import './App.css'

function App() {

  // 🧠 carrito estable (producción)
  const [carrito, setCarrito] = useState(() => {
    try {
      const saved = localStorage.getItem("carrito")
      const parsed = saved ? JSON.parse(saved) : []

      // validación de seguridad
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  // 💾 persistencia segura
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito))
  }, [carrito])

  // ➕ agregar producto estable
  const agregarAlCarrito = (nombre, precio) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.nombre === nombre)

      if (existe) {
        return prev.map(item =>
          item.nombre === nombre
            ? {
                ...item,
                cantidad: (item.cantidad || 1) + 1
              }
            : item
        )
      }

      return [
        ...prev,
        {
          nombre,
          precio: Number(precio),
          id: Date.now(),
          cantidad: 1
        }
      ]
    })
  }

  // ➖ eliminar producto estable
  const eliminarProducto = (id) => {
    setCarrito(prev => {
      const item = prev.find(p => p.id === id)
      if (!item) return prev

      if ((item.cantidad || 1) > 1) {
        return prev.map(p =>
          p.id === id
            ? { ...p, cantidad: p.cantidad - 1 }
            : p
        )
      }

      return prev.filter(p => p.id !== id)
    })
  }

  // 🧹 vaciar carrito seguro
  const vaciarCarrito = () => {
    const ok = window.confirm("¿Seguro que quieres vaciar el carrito?")
    if (ok) setCarrito([])
  }

  // 💰 total estable
  const total = carrito.reduce(
    (sum, item) =>
      sum + (Number(item.precio) * (item.cantidad || 1)),
    0
  )

  // 🧾 mensaje profesional negocio real
  const generarMensaje = () => {
    let mensaje = "🧾 NUEVO PEDIDO - NOVA LICENCIAS\n\n"

    carrito.forEach(item => {
      mensaje += `📦 ${item.nombre}\n`
      mensaje += `   Cantidad: ${item.cantidad}\n`
      mensaje += `   Subtotal: S/${item.precio * item.cantidad}\n\n`
    })

    mensaje += `💰 TOTAL FINAL: S/${total}\n\n`
    mensaje += `🚀 Gracias por tu compra`

    return encodeURIComponent(mensaje)
  }

  const carritoSeguro = Array.isArray(carrito) ? carrito : []

  return (
    <div className="page">

      {/* HEADER */}
      <header className="navbar">
        <h1>Nova Licencias</h1>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="inicio" className="hero">
        <h2>Licencias digitales originales con entrega rápida</h2>
        <p>Compra licencias digitales de forma rápida, segura y con atención personalizada.</p>

        <a className="btn" href="https://wa.me/51933144900" target="_blank">
          Consultar por WhatsApp
        </a>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="productos">

        <h2>Catálogo de productos</h2>

        <div className="grid">

          <div className="card">
            <h3>Windows 11 Pro</h3>
            <p>Licencia digital para activación de Windows.</p>
            <strong>S/ 49.90</strong>

            <button onClick={() => agregarAlCarrito("Windows 11 Pro", 49.9)}>
              Comprar
            </button>
          </div>

          <div className="card">
            <h3>Microsoft Office</h3>
            <p>Word, Excel y PowerPoint.</p>
            <strong>S/ 59.90</strong>

            <button onClick={() => agregarAlCarrito("Microsoft Office", 59.9)}>
              Comprar
            </button>
          </div>

          <div className="card">
            <h3>Antivirus Premium</h3>
            <p>Protección completa para tu PC.</p>
            <strong>S/ 39.90</strong>

            <button onClick={() => agregarAlCarrito("Antivirus Premium", 39.9)}>
              Comprar
            </button>
          </div>

        </div>
      </section>

      {/* 🛒 CARRITO ESTABLE FINAL */}
      <div className="info">

        <h2>🛒 Carrito ({carritoSeguro.length})</h2>

        {carritoSeguro.length === 0 ? (
          <p>Carrito vacío</p>
        ) : (
          carritoSeguro.map(item => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8
              }}
            >
              <p>
                {item.nombre} x{item.cantidad} - S/ {item.precio * item.cantidad}
              </p>

              <button onClick={() => eliminarProducto(item.id)}>
                ❌
              </button>
            </div>
          ))
        )}

        <h3>💰 Total: S/ {total}</h3>

        {carritoSeguro.length > 0 && (
          <>
            <a
              className="btn"
              href={`https://wa.me/51933144900?text=${generarMensaje()}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              🧾 Finalizar pedido
            </a>

            <button onClick={vaciarCarrito}>
              🗑 Vaciar carrito
            </button>
          </>
        )}
      </div>

      {/* INFO */}
      <section className="info">
        <h2>¿Por qué comprar aquí?</h2>
        <p>Entrega digital, soporte de instalación y atención directa por WhatsApp.</p>
      </section>

      {/* TERMINOS */}
      <section className="info">
        <h2>Términos y condiciones</h2>
        <p>
          Todas las licencias son digitales y legítimas.
          No se venden cracks ni software ilegal.
        </p>
      </section>

      {/* FOOTER */}
      <footer id="contacto">
        <p>Correo: dadelcastillor@gmail.com</p>
        <p>© 2026 Nova Licencias</p>
      </footer>

    </div>
  )
}

export default App