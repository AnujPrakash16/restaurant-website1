export default function Navbar(){
    return(
        <nav style={{
            position: 'sticky',
            top: 0,
            backgroundColor: '#8B4513',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000,
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h1 style={{ color: 'white', fontSize: '1.8rem', margin: 0 }}>
              🌶️ The Gangaur
            </h1>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '500'
                }}>
                  {item}
                </a>
              ))}
            </div>
          </nav>
    )
}