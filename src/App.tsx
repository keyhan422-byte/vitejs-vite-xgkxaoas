export default function App() {
  const whatsappNumber = "50577850739";

  const productos = [
    {
      id: 1,
      nombre: "Palmera Areca",
      categoria: "Plantas y flores",
      precio: "C$1,300",
      imagen:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
      descripcion: "Ideal para interiores y terrazas.",
    },
    {
      id: 2,
      nombre: "Orquídea Decorativa",
      categoria: "Plantas y flores",
      precio: "C$850",
      imagen:
        "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=900&q=80",
      descripcion: "Flor elegante para hogar u oficina.",
    },
    {
      id: 3,
      nombre: "Maceta Premium",
      categoria: "Adornos",
      precio: "C$700",
      imagen:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
      descripcion: "Maceta decorativa moderna.",
    },
    {
      id: 4,
      nombre: "Piedra Decorativa",
      categoria: "Adornos",
      precio: "C$500",
      imagen:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
      descripcion: "Ideal para senderos y jardineras.",
    },
    {
      id: 5,
      nombre: "Mantenimiento de Jardines",
      categoria: "Servicios de mantenimiento",
      precio: "Cotizar",
      imagen:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
      descripcion: "Poda, limpieza y embellecimiento.",
    },
    {
      id: 6,
      nombre: "Instalación de Césped",
      categoria: "Instalación",
      precio: "Cotizar",
      imagen:
        "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
      descripcion: "Instalación de césped natural.",
    },
  ];

  function crearLinkWhatsApp(producto) {
    const mensaje = `Hola, quiero cotizar: ${producto.nombre}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
  }

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fffde7",
        color: "#1f2937",
        minHeight: "100vh",
        margin: 0,
      }}
    >
      <header
        style={{
          background: "linear-gradient(90deg, #1b5e20, #43a047, #fdd835)",
          color: "#fff",
          padding: "24px 16px",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: "32px" }}>🌿 El Conserje</h1>
            <p style={{ margin: "8px 0 0 0" }}>
              Plantas, adornos, mantenimiento e instalación
            </p>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundColor: "#fdd835",
              color: "#1b5e20",
              padding: "12px 16px",
              textDecoration: "none",
              borderRadius: "10px",
              fontWeight: "bold",
            }}
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "24px 16px" }}>
        <section
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "18px",
            padding: "20px",
            marginBottom: "24px",
            border: "2px solid #fdd835",
          }}
        >
          <h2 style={{ marginTop: 0, color: "#1b5e20" }}>Catálogo de Jardinería</h2>
          <p style={{ marginBottom: 0 }}>
            Soluciones profesionales en plantas y flores, adornos, mantenimiento
            e instalación. Consultá directamente por WhatsApp.
          </p>
        </section>

        <section style={{ marginBottom: "24px" }}>
          <h2 style={{ color: "#1b5e20" }}>Categorías</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <span
              style={{
                backgroundColor: "#1b5e20",
                color: "#fff",
                padding: "10px 14px",
                borderRadius: "999px",
                fontWeight: "bold",
              }}
            >
              Plantas y flores
            </span>
            <span
              style={{
                backgroundColor: "#fdd835",
                color: "#1b5e20",
                padding: "10px 14px",
                borderRadius: "999px",
                fontWeight: "bold",
              }}
            >
              Adornos
            </span>
            <span
              style={{
                backgroundColor: "#fdd835",
                color: "#1b5e20",
                padding: "10px 14px",
                borderRadius: "999px",
                fontWeight: "bold",
              }}
            >
              Servicios de mantenimiento
            </span>
            <span
              style={{
                backgroundColor: "#fdd835",
                color: "#1b5e20",
                padding: "10px 14px",
                borderRadius: "999px",
                fontWeight: "bold",
              }}
            >
              Instalación
            </span>
          </div>
        </section>

        <section>
          <h2 style={{ color: "#1b5e20" }}>Productos y servicios</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {productos.map((producto) => (
              <div
                key={producto.id}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <div style={{ padding: "16px" }}>
                  <div
                    style={{
                      display: "inline-block",
                      backgroundColor: "#fdd835",
                      color: "#1b5e20",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      marginBottom: "10px",
                    }}
                  >
                    {producto.categoria}
                  </div>

                  <h3 style={{ margin: "0 0 8px 0" }}>{producto.nombre}</h3>
                  <p style={{ color: "#4b5563" }}>{producto.descripcion}</p>

                  <div
                    style={{
                      marginTop: "14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <strong style={{ color: "#1b5e20", fontSize: "18px" }}>
                      {producto.precio}
                    </strong>

                    <a
                      href={crearLinkWhatsApp(producto)}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        backgroundColor: "#1b5e20",
                        color: "#fff",
                        padding: "10px 14px",
                        textDecoration: "none",
                        borderRadius: "10px",
                        fontWeight: "bold",
                      }}
                    >
                      Consultar
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        style={{
          position: "fixed",
          right: "18px",
          bottom: "18px",
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          backgroundColor: "#25D366",
          color: "#fff",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "26px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
        }}
      >
        💬
      </a>

      <footer
        style={{
          marginTop: "30px",
          backgroundColor: "#1b5e20",
          color: "#fff",
          padding: "22px 16px",
          borderTop: "4px solid #fdd835",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h3 style={{ margin: "0 0 8px 0" }}>El Conserje</h3>
          <p style={{ margin: 0 }}>
            Plantas y flores • Adornos • Mantenimiento • Instalación
          </p>
        </div>
      </footer>
    </div>
  );
}
