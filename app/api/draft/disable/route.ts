import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { type NextRequest } from 'next/server';

export const GET = async (request: NextRequest) => {
  const { searchParams } = request.nextUrl;
  const slug = searchParams.get('slug') ?? '/';

  (await draftMode()).disable();

  redirect(slug);
};
