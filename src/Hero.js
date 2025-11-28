export default function Hero(){
    return(
        <section id="home" style={{
            minHeight: '100vh',
            background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600) center/cover',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            textAlign: 'center',
            padding: '2rem'
          }}>
            <h1 style={{ fontSize: '4rem', marginBottom: '1rem', fontWeight: '700' }}>
              Welcome to The Gangaur
            </h1>
            <p style={{ fontSize: '1.5rem', marginBottom: '2rem', maxWidth: '600px' }}>
              Experience authentic Indian cuisine crafted with love and traditional spices
            </p>
            <a href="#menu" style={{
              padding: '1rem 2.5rem',
              backgroundColor: '#FF6B35',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              transition: 'transform 0.3s ease'
            }}>
              View Menu
            </a>
          </section>
    )
}