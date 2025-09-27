import React from 'react';
import Button from '../components/common/Button';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="hero-about page-section">
        <div className="container">
          <h2>Quem Somos</h2>
          <p>Na Minha Empresa, somos apaixonados por inovação e excelência. Com uma equipe dedicada e anos de experiência, transformamos desafios em oportunidades e ideias em realidade.</p>
        </div>
      </section>

      <section className="mission-vision page-section">
        <div className="container">
          <h2>Nossa Missão e Visão</h2>
          <div className="content-grid">
            <div>
              <h3>Missão:</h3>
              <p>Capacitar empresas e indivíduos através de soluções tecnológicas inovadoras, eficientes e sustentáveis, promovendo crescimento e impacto positivo.</p>
              <h3>Visão:</h3>
              <p>Ser reconhecida como líder em inovação tecnológica, parceira estratégica na transformação digital e referência em qualidade e satisfação do cliente.</p>
            </div>
            <div className="image-grid">
              <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Visão estratégica" />
              <img src="https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Colaboração" />
            </div>
          </div>
        </div>
      </section>

      <section className="team-section page-section">
        <div className="container">
          <h2>Nossa Equipe</h2>
          <p>Conheça os rostos por trás do nosso sucesso. Uma equipe multidisciplinar e apaixonada pelo que faz.</p>
          <div className="image-grid">
            <div className="service-card">
              <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="João Silva" />
              <h3>João Silva</h3>
              <p>CEO & Fundador</p>
            </div>
            <div className="service-card">
              <img src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Maria Oliveira" />
              <h3>Maria Oliveira</h3>
              <p>Diretora de Tecnologia</p>
            </div>
            <div className="service-card">
              <img src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Carlos Souza" />
              <h3>Carlos Souza</h3>
              <p>Gerente de Projetos</p>
            </div>
          </div>
        </div>
      </section>

      <section className="call-to-action page-section">
        <div className="container">
          <h2>Junte-se a Nós!</h2>
          <p>Estamos sempre em busca de talentos. Se você é apaixonado por tecnologia, confira nossas vagas.</p>
          <Button variant="primary" onClick={() => console.log('Ver Vagas clicado')}>Ver Vagas</Button>
        </div>
      </section>
    </div>
  );
};

export default About;
