import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderTheme } from 'styles/render-theme';

import { Contact } from '.';
import mock from './mock';

describe('<Contact />', () => {
  it('should render component <Contact />', () => {
    renderTheme(
      <Contact
        name={mock.name}
        email={mock.email}
        message={mock.message}
        phone={mock.phone}
      />,
    );

    expect(screen.getByRole('textbox', { name: 'Nome' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: 'Mensagem' }),
    ).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Enviar' })).toBeInTheDocument();

    expect(
      screen.getByText('Entre em contato com Larissa Mancini'),
    ).toHaveAttribute(
      'href',
      'https://api.whatsapp.com/send?phone=556792380886&text=Olá,%20Larissa%20Mancini',
    );
    expect(
      screen.getByText('Entre em contato com Larissa Mancini'),
    ).toHaveAttribute('target', '_blank');

    expect(
      screen.getByText('Entre em contato com Hellen Almeida'),
    ).toHaveAttribute(
      'href',
      'https://api.whatsapp.com/send?phone=556791438422&text=Olá,%20Hellen%20Almeida',
    );
    expect(
      screen.getByText('Entre em contato com Hellen Almeida'),
    ).toHaveAttribute('target', '_blank');
  });

  it('should handle typing in inputs and textarea', async () => {
    const user = userEvent.setup();
    renderTheme(
      <Contact
        name={mock.name}
        email={mock.email}
        message={mock.message}
        phone={mock.phone}
      />,
    );

    const inputNome = screen.getByRole('textbox', { name: 'Nome' });
    const inputEmail = screen.getByRole('textbox', { name: 'Email' });
    const inputMensagem = screen.getByRole('textbox', { name: 'Mensagem' });

    await user.click(inputNome);
    await user.type(inputNome, 'Nome');
    await user.clear(inputNome);
    fireEvent.click(inputEmail);

    await user.click(inputEmail);
    await user.type(inputEmail, 'Email');
    await user.clear(inputEmail);
    fireEvent.click(inputNome);

    await user.click(inputMensagem);
    await user.type(inputMensagem, 'Mensagem');
    await user.clear(inputMensagem);
    fireEvent.click(inputNome);
  });
});
