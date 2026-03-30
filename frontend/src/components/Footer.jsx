import "../styles/global.css"; // Você pode criar um footer.css se preferir

const Footer = () => {
  return (
    <footer style={{ textAlign: 'center', padding: '20px', background: '#222', color: '#fff', marginTop: '50px' }}>
      <p>&copy; 2024 - Sistema de Gerenciamento JWT</p>
      <div>
        <a href="#" style={{ color: '#fff', margin: '0 10px' }}>Facebook</a>
        <a href="#" style={{ color: '#fff', margin: '0 10px' }}>Instagram</a>
        <a href="#" style={{ color: '#fff', margin: '0 10px' }}>LinkedIn</a>
      </div>
    </footer>
  );
};

export default Footer;
