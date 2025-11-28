export default function Gallery() {
    return (
      <section id="gallery" style={{
        padding: '4rem 2rem',
        backgroundColor: '#FFF8D9'
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: '#8B4513'
        }}>
          Gallery
        </h2>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {[
            'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500',
            'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500',
            'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500',
            'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=500'
          ].map((url, index) => (
            <div key={index} style={{
              height: '300px',
              backgroundImage: `url(${url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          ))}
        </div>
      </section>
    );
  }