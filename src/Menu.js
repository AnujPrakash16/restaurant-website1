
export default function Menu() {
    const menuItems = [
      { name: 'Butter Chicken', price: '₹280', desc: 'Tender chicken in creamy tomato sauce', image: '🍗' },
      { name: 'Paneer Tikka', price: '₹220', desc: 'Grilled cottage cheese with spices', image: '🧀' },
      { name: 'Biryani', price: '₹250', desc: 'Fragrant basmati rice with aromatic spices', image: '🍚' },
      { name: 'Dal Makhani', price: '₹180', desc: 'Creamy black lentils slow-cooked overnight', image: '🥘' },
      { name: 'Naan', price: '₹40', desc: 'Fresh tandoor-baked flatbread', image: '🫓' },
      { name: 'Gulab Jamun', price: '₹80', desc: 'Soft milk dumplings in sweet syrup', image: '🍮' }
    ];
  
    return (
      <section id="menu" style={{
        padding: '4rem 2rem',
        backgroundColor: '#fff',
        minHeight: '100vh'
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: '#8B4513'
        }}>
          Our Menu
        </h2>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {menuItems.map((item, index) => (
            <div key={index} style={{
              backgroundColor: '#FFF8DC',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }}>
                {item.image}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#8B4513' }}>
                {item.name}
              </h3>
              <p style={{ color: '#666', marginBottom: '1rem', lineHeight: '1.6' }}>
                {item.desc}
              </p>
              <div style={{ 
                fontSize: '1.3rem', 
                fontWeight: 'bold', 
                color: '#FF6B35' 
              }}>
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }