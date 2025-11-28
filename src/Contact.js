export default function Contact() {
    return (
      <section id="contact" style={{
        padding: '4rem 2rem',
        backgroundColor: '#8B4513',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
          Visit Us
        </h2>
        <div style={{ 
          maxWidth: '600px', 
          margin: '0 auto',
          fontSize: '1.2rem',
          lineHeight: '2'
        }}>
          <p>📍 123 Main Road, Ranchi,Jharkhand-834000</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 info@thegangaur.com</p>
          <p>🕐 Open Daily: 11 AM - 11 PM</p>
        </div>
      </section>
    );
  }