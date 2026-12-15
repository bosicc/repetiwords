'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireUser } from '../../lib/auth';
import { getAccountLanguage } from '../../lib/app-database';
import { accountWordLists } from '../../lib/account-word-lists';

export async function saveReadingWords(previous, form) {
  const user = await requireUser();
  if (await getAccountLanguage(user.id) !== 'pt-PT') return { error: true };
  let id;
  try {
    const lists = await accountWordLists();
    const destination = form.get('list');
    id = await lists.saveSelection(destination ? Number(destination) : null, form.get('name'), form.getAll('word').map(Number));
  } catch {
    return { error: true };
  }
  revalidatePath('/word-lists');
  revalidatePath(`/word-lists/${id}`);
  revalidatePath('/reading');
  redirect(`/word-lists/${id}`);
}
