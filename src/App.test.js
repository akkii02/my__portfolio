import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows Akshay’s work, contact information and downloadable résumé', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Akshay Sable');
  expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('download');
  expect(screen.getByRole('link', { name: 'Email Akshay' })).toHaveAttribute(
    'href', 'mailto:akshaysable097@gmail.com'
  );
  const nav = screen.getByRole('navigation', { name: 'Main' });
  within(nav).getAllByRole('link').forEach(link => {
    expect(document.querySelector(link.hash)).toBeInTheDocument();
  });
});

test('highlights Python, machine learning and AI automation', () => {
  render(<App />);
  const skills = within(screen.getByRole('region', { name: 'Technical skills' }));
  for (const label of ['Python', 'Model training', 'AI chatbots', 'Workflow automation']) {
    expect(skills.getByText(label)).toBeVisible();
  }
  expect(screen.getByRole('button', { name: 'SMS Spam Detection' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Automotive AI Chatbot' })).toBeVisible();
});

test('lets visitors expand and collapse the additional projects', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: /View \d+ more projects/ });
  expect(screen.getByText('Hackathon Web App')).not.toBeVisible();
  fireEvent.click(button);
  expect(screen.getByText('Hackathon Web App')).toBeVisible();
  expect(button).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(button);
  expect(screen.getByText('Hackathon Web App')).not.toBeVisible();
});

test('offers project links only when a public destination is available', () => {
  // jsdom does not implement the native dialog methods.
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };

  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'AI Tender Evaluation' }));
  expect(within(screen.getByRole('dialog')).queryByRole('link')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Close project' }));
  expect(screen.queryByRole('dialog')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'SMS Spam Detection' }));
  const spam = within(screen.getByRole('dialog'));
  expect(spam.getByText(/Multinomial Naive Bayes/)).toBeVisible();
  expect(spam.queryByRole('link', { name: 'Live demo' })).toBeNull();
  expect(spam.getByRole('link', { name: 'Code' })).toHaveAttribute('href', 'https://github.com/akkii02/Sms-Spam-Detection-App');
  fireEvent.click(spam.getByRole('button', { name: 'Close project' }));

  fireEvent.click(screen.getByRole('button', { name: /CryptoScan Pro/ }));
  const dialog = within(screen.getByRole('dialog'));
  expect(dialog.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', 'https://cryptopro-six.vercel.app/');
  expect(dialog.getByRole('link', { name: 'Code' })).toHaveAttribute('href', 'https://github.com/akkii02/cryptopro');
});
