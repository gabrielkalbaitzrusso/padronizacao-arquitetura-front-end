import React from 'react';
import Button from '../components/common/Button';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section page-section">
        <div className="container">
          <h2>Bem-vindo à Minha Empresa</h2>
          <p>Sua parceira ideal em soluções inovadoras e de alta qualidade. Descubra como podemos transformar suas ideias em realidade.</p>
          <Button variant="primary" onClick={() => console.log('Saiba Mais clicado')}>Saiba Mais</Button>
        </div>
      </section>

      <section className="about-preview-section page-section">
        <div className="container">
          <h2>Quem Somos</h2>
          <p>Com anos de experiência no mercado, somos uma equipe dedicada a oferecer excelência e resultados que superam expectativas. Nossa paixão é inovar e construir o futuro.</p>
          <div className="image-grid">
            <img src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Equipe trabalhando" />
            <img src="https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Reunião de negócios" />
            <img src="https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Colaboradores sorrindo" />
          </div>
        </div>
      </section>

      <section className="services-preview-section page-section">
        <div className="container">
          <h2>Nossos Serviços</h2>
          <p>Oferecemos uma gama completa de serviços para atender às suas necessidades, desde consultoria estratégica até desenvolvimento e implementação.</p>
          <div className="image-grid">
            <div className="service-card">
              <h3>Consultoria</h3>
              <p>Análise e planejamento estratégico para otimizar seus processos e resultados.</p>
            </div>
            <div className="service-card">
              <h3>Desenvolvimento</h3>
              <p>Criação de soluções personalizadas, do conceito à entrega, com tecnologia de ponta.</p>
            </div>
            <div className="service-card">
              <h3>Suporte</h3>
              <p>Manutenção e suporte contínuo para garantir o funcionamento perfeito de suas operações.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-preview-section page-section">
        <div className="container">
          <h2>Entre em Contato</h2>
          <p>Tem um projeto em mente ou gostaria de saber mais? Fale conosco! Estamos prontos para ajudar.</p>
          <Button variant="primary" onClick={() => console.log('Fale Conosco clicado')}>Fale Conosco</Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
