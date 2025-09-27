import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Contact from './Contact';
import { BrowserRouter as Router } from 'react-router-dom';

describe('Contact Page', () => {
  test('renderiza o título "Entre em Contato"', () => {
    render(
      <Router>
        <Contact />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Entre em Contato/i })).toBeInTheDocument();
  });

  test('renderiza o formulário de contato com todos os campos', () => {
    render(
      <Router>
        <Contact />
      </Router>
    );
    expect(screen.getByLabelText(/Nome:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Assunto:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mensagem:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Enviar Mensagem/i })).toBeInTheDocument();
  });

  test('permite digitar nos campos do formulário', () => {
    render(
      <Router>
        <Contact />
      </Router>
    );
    const nameInput = screen.getByLabelText(/Nome:/i);
    fireEvent.change(nameInput, { target: { value: 'Teste Nome' } });
    expect(nameInput).toHaveValue('Teste Nome');

    const emailInput = screen.getByLabelText(/Email:/i);
    fireEvent.change(emailInput, { target: { value: 'teste@example.com' } });
    expect(emailInput).toHaveValue('teste@example.com');

    const subjectInput = screen.getByLabelText(/Assunto:/i);
    fireEvent.change(subjectInput, { target: { value: 'Teste Assunto' } });
    expect(subjectInput).toHaveValue('Teste Assunto');

    const messageInput = screen.getByLabelText(/Mensagem:/i);
    fireEvent.change(messageInput, { target: { value: 'Esta é uma mensagem de teste.' } });
    expect(messageInput).toHaveValue('Esta é uma mensagem de teste.');
  });

  test('envia o formulário e limpa os campos', async () => {
    const consoleSpy = jest.spyOn(console, 'log');
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <Router>
        <Contact />
      </Router>
    );

    fireEvent.change(screen.getByLabelText(/Nome:/i), { target: { value: 'Teste Nome' } });
    fireEvent.change(screen.getByLabelText(/Email:/i), { target: { value: 'teste@example.com' } });
    fireEvent.change(screen.getByLabelText(/Assunto:/i), { target: { value: 'Teste Assunto' } });
    fireEvent.change(screen.getByLabelText(/Mensagem:/i), { target: { value: 'Esta é uma mensagem de teste.' } });

    fireEvent.click(screen.getByRole('button', { name: /Enviar Mensagem/i }));

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Formulário enviado:', {
        name: 'Teste Nome',
        email: 'teste@example.com',
        subject: 'Teste Assunto',
        message: 'Esta é uma mensagem de teste.',
      });
      expect(alertSpy).toHaveBeenCalledWith('Mensagem enviada com sucesso! Em breve entraremos em contato.');
      expect(screen.getByLabelText(/Nome:/i)).toHaveValue('');
      expect(screen.getByLabelText(/Email:/i)).toHaveValue('');
      expect(screen.getByLabelText(/Assunto:/i)).toHaveValue('');
      expect(screen.getByLabelText(/Mensagem:/i)).toHaveValue('');
    });

    consoleSpy.mockRestore();
    alertSpy.mockRestore();
  });

  test('renderiza informações de contato e localização', () => {
    render(
      <Router>
        <Contact />
      </Router>
    );
    expect(screen.getByText(/Informações de Contato/i)).toBeInTheDocument();
    expect(screen.getByText(/Endereço:/i)).toBeInTheDocument();
    expect(screen.getByText(/Telefone:/i)).toBeInTheDocument();
    expect(screen.getByText(/Email:/i)).toBeInTheDocument();
    expect(screen.getByText(/Localização/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Escritório/i)).toBeInTheDocument();
  });
});
