import React from 'react';
import Button from '../components/common/Button';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      name: 'Consultoria Estratégica',
      description: 'Análise aprofundada e planejamento estratégico para otimizar seus processos e impulsionar o crescimento.',
      icon: 'fas fa-lightbulb',
    },
    {
      id: 2,
      name: 'Desenvolvimento de Software',
      description: 'Criação de soluções personalizadas, desde aplicativos móveis a sistemas complexos, com tecnologia de ponta.',
      icon: 'fas fa-code',
    },
    {
      id: 3,
      name: 'Marketing Digital',
      description: 'Estratégias completas de marketing online para aumentar sua visibilidade, engajamento e conversões.',
      icon: 'fas fa-bullhorn',
    },
    {
      id: 4,
      name: 'Suporte e Manutenção',
      description: 'Garantia de funcionamento contínuo e eficiente de suas operações com suporte técnico especializado.',
      icon: 'fas fa-headset',
    },
    {
      id: 5,
      name: 'Cloud Computing',
      description: 'Soluções em nuvem para escalabilidade, segurança e flexibilidade da sua infraestrutura de TI.',
      icon: 'fas fa-cloud',
    },
  ];

  const testimonials = [
    {
      id: 1,
      quote: 'A Minha Empresa transformou a forma como operamos. O suporte é impecável e as soluções são de outro nível!',
      author: 'Ana Paula, CEO da Tech Solutions',
    },
    {
      id: 2,
      quote: 'Serviços de alta qualidade e uma equipe sempre pronta para ajudar. Recomendo a todos que buscam inovação.',
      author: 'Roberto Carlos, Diretor de Inovação da Global Corp',
    },
  ];

  const handleLearnMore = (id) => {
    console.log(`Saber Mais sobre o serviço: ${id}`);
    // Lógica para navegar para a página de detalhes do serviço
  };

  return (
    <div className="services-page">
      <section className="page-section hero-services">
        <div className="container">
          <h2>Nossos Serviços</h2>
          <p>Oferecemos uma gama completa de serviços para atender às suas necessidades e impulsionar o seu negócio.</p>
        </div>
      </section>

      <section className="page-section service-list">
        <div className="container">
          <div className="service-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <i className={`${service.icon} service-icon`}></i>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <Button variant="outline-primary" onClick={() => handleLearnMore(service.id)}>Saber Mais</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section testimonials">
        <div className="container">
          <h2>O que nossos clientes dizem</h2>
          <div className="testimonial-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <p className="quote">"{testimonial.quote}"</p>
                <p className="author">- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section call-to-action">
        <div className="container">
          <h2>Vamos Construir Algo Incrível Juntos!</h2>
          <p>Entre em contato para discutir seu próximo projeto e como podemos ajudar.</p>
          <Button variant="primary" onClick={() => console.log('Iniciar Projeto clicado')}>Iniciar Projeto</Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
