import "../styles/global.css";

const Contatos = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh', textAlign: 'center' }}>
      <div style={{ background: '#1a1a1a', padding: '40px', borderRadius: '15px', border: '1px solid #333' }}>
        <h2 style={{ color: '#2563eb' }}>Canais de Atendimento</h2>
        <p style={{ margin: '20px 0' }}>Dúvidas sobre o sistema JWT? Envie uma mensagem:</p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="text" placeholder="Seu Nome" style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          <textarea placeholder="Sua dúvida ou sugestão" style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff', height: '100px' }}></textarea>
          <button type="button" style={{ padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>ENVIAR MENSAGEM</button>
        </form>
      </div>
    </div>
  );
};

export default Contatos;