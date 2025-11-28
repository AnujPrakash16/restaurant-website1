export default function About() {
    return (
      <section id="about" style={{
        padding: '4rem 2rem',
        backgroundColor: '#FFF8DC',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#8B4513' }}>
          Our Story
        </h2>
        <p style={{ 
          fontSize: '1.2rem', 
          maxWidth: '800px', 
          margin: '0 auto',
          lineHeight: '1.8',
          color: '#333'
        }}>
          For over 15 years, The Gangaur has been serving authentic Indian cuisine
          to the Ranchi community. Our chefs use traditional recipes passed down through
          generations, combined with the freshest local ingredients to create
          unforgettable dining experiences.
        </p>
      </section>
    );
  }