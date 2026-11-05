import { useActionState } from 'react';
import { submitContact } from './actions';
'use client';
export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(submitContact, { message: '' });

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Kontakt</h1>
      <form action={formAction}>
        <input name="email" type="email" placeholder="Twój e-mail" required />
        <button type="submit" disabled={isPending}>
          {isPending ? 'Wysyłanie...' : 'Wyślij'}
        </button>
      </form>
      {state.message && <p>{state.message}</p>}
    </main>
  );
}




async function submitContact(formData) {
  'use server';

  const name = formData.get('name');
  const email = formData.get('email');

  // Tu normalnie zapisalibyśmy dane np. do bazy danych
  console.log('Nowe zgłoszenie:', { name, email });
}

export default function ContactPage() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Kontakt</h1>
      <form action={submitContact}>
        <div>
          <label htmlFor="name">Imię</label>
          <input id="name" name="name" type="text" required />
        </div>
        <div>
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required />
        </div>
        <button type="submit">Wyślij</button>
      </form>
    </main>
  );
}