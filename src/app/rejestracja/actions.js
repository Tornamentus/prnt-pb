'use server';

import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

// useActionState wywołuje akcję z DWOMA argumentami: (poprzedniStan, formData)
export async function zarejestrujUzytkownika(prevState, formData) {
  const email = formData.get('email')?.toString();
  const haslo = formData.get('haslo')?.toString();

  if (!email || !haslo || haslo.length < 8) {
    return { success: false, message: 'Podaj email i hasło (min. 8 znaków).' };
  }

  const istniejacy = await prisma.user.findUnique({ where: { email } });
  if (istniejacy) {
    return { success: false, message: 'Konto z tym adresem już istnieje.' };
  }

  const passwordHash = await bcrypt.hash(haslo, 10);

  await prisma.user.create({
    data: { email, passwordHash },
  });

  return { success: true, message: 'Konto utworzone — możesz się zalogować.' };
}
