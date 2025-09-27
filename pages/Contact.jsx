import React, { useState } from 'react';
import Button from '../components/common/Button';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulário enviado:', formData);
    alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="contact-page">
      <section className="page-section hero-contact">
        <div className="container">
          <h2>Entre em Contato</h2>
          <p>Estamos ansiosos para ouvir suas ideias e discutir como podemos ajudar seu negócio a prosperar.</p>
        </div>
      </section>

      <section className="page-section contact-details-section">
        <div className="container contact-details-grid">
          <div className="contact-details">
            <h3>Informações de Contato</h3>
            <p><i className="fas fa-map-marker-alt"></i> Endereço: Rua da Inovação, 123, Cidade Tech, Estado Digital</p>
            <p><i className="fas fa-phone"></i> Telefone: (XX) XXXX-XXXX</p>
            <p><i className="fas fa-envelope"></i> Email: contato@minhaempresa.com</p>
            <p><i className="fas fa-clock"></i> Horário de Atendimento: Seg-Sex, 9h-18h</p>
          </div>
          <div className="contact-details">
            <h3>Localização</h3>
            <img src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Escritório" className="location-image" />
            <p>Visite nosso escritório para um café e uma conversa sobre seu projeto.</p>
          </div>
        </div>
      </section>

      <section className="page-section contact-form-section">
        <div className="container">
          <h2>Envie-nos uma Mensagem</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nome:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Assunto:</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensagem:</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <Button type="submit" variant="primary">Enviar Mensagem</Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
