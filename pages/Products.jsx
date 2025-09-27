import React from 'react';
import ProductCard from '../components/specific/ProductCard';
import Button from '../components/common/Button';
import '../styles/Products.css';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Plataforma de Gestão Empresarial',
      description: 'Solução completa para otimizar processos, finanças e recursos humanos da sua empresa.',
      image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 2,
      name: 'Sistema de CRM Inteligente',
      description: 'Gerencie seus clientes e vendas de forma eficiente com inteligência artificial e automação.',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 3,
      name: 'Aplicativo Mobile Personalizado',
      description: 'Desenvolvimento de aplicativos nativos e híbridos para iOS e Android, sob medida para seu negócio.',
      image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 4,
      name: 'Consultoria em Transformação Digital',
      description: 'Guia estratégico para digitalizar sua empresa, adotando as melhores práticas e tecnologias.',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 5,
      name: 'Soluções de Cloud Computing',
      description: 'Migração e gestão de infraestrutura na nuvem para escalabilidade, segurança e performance.',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
  ];

  const handleProductDetails = (id) => {
    console.log(`Ver detalhes do produto: ${id}`);
    // Lógica para navegar para a página de detalhes do produto
  };

  return (
    <div className="products-page">
      <section className="page-section hero-products">
        <div className="container">
          <h2>Nossos Produtos</h2>
          <p>Descubra as soluções inovadoras que impulsionarão o crescimento e a eficiência do seu negócio.</p>
        </div>
      </section>

      <section className="page-section product-list">
        <div className="container">
          <div className="image-grid">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onDetailsClick={handleProductDetails}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section call-to-action">
        <div className="container">
          <h2>Pronto para Inovar?</h2>
          <p>Entre em contato conosco para uma demonstração personalizada de nossos produtos.</p>
          <Button variant="primary" onClick={() => console.log('Solicitar Demonstração clicado')}>Solicitar Demonstração</Button>
        </div>
      </section>
    </div>
  );
};

export default Products;
