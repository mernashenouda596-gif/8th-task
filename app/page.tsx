export default function Home() {
  const carsData = [
    { id: 1, name: "Mercedes AMG GT", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=600" },
    { id: 2, name: "G-Class SUV", img: "https://images.unsplash.com/photo-1520050206274-a1ae446cb3cc?q=80&w=600" },
    { id: 3, name: "S-Class Luxury", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600" },
    { id: 4, name: "Electric EQS", img: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?q=80&w=600" },
    { id: 5, name: "Sport Coupe", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600" },
    { id: 6, name: "Classic Silver", img: "https://images.unsplash.com/photo-1542362567-b05503f35259?q=80&w=600" },
    { id: 7, name: "Dark Edition", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=600" },
    { id: 8, name: "Modern Luxury", img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=600" },
  ];

  return (
    <main style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'sans-serif', margin: 0, padding: 0 }}>
      
      {/* Nav bar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 50px',
        backgroundColor: 'rgba(0,0,0,0.9)',
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 1000,
        boxSizing: 'border-box',
        borderBottom: '1px solid #222'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px' }}>MERCEDES-BENZ</div>
        
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>Home</a>
          <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>Services</a>
          <a href="#" style={{ color: '#fff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>Models</a>
          <button style={{
            padding: '8px 20px',
            backgroundColor: '#fff',
            color: '#000',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>Login</button>
        </div>
      </nav>

      {/* Header */}
      <header style={{ 
        padding: '450px 20px 80px', 
        textAlign: 'center', 
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center' 
      }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: '0'}}>THE ALL-ELECTRIC EQS</h1>
        <p style={{ fontSize: '1.2rem', color: '#ccc', margin: '20px 0' }}>This is for you, world. A new era of luxury has arrived.</p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button style={{ padding: '12px 30px', backgroundColor: '#fff', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>Discover More</button>
          <button style={{ padding: '12px 30px', backgroundColor: 'transparent', color: '#fff', border: '1px solid #fff', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>Configure Yours</button>
        </div>
      </header>


      <section style={{ padding: '80px 20px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '50px', fontSize: '2.2rem', fontWeight: '300' }}>Explore Luxury Models</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '25px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {carsData.map((car) => (
            <div key={car.id} style={{
              position: 'relative',
              aspectRatio: '1/1',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 15px 30px rgba(0,0,0,0.5)',
              border: '1px solid #222',
              cursor: 'pointer'
            }}>
              <img
                src={car.img}
                alt={car.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '25px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.9))'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{car.name}</h3>
                <span style={{ fontSize: '0.85rem', color: '#aaa' }}>View Details →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: '50px', color: '#444', borderTop: '1px solid #111' }}>
        © 2026 Mercedes-Benz Portfolio. Built with passion by MIRNA.
      </footer>
    </main>
  );
}