import { NextResponse } from 'next/server';

import { readClientIp } from '@/lib/client-ip';
import { contactSchema } from '@/lib/contact-schema';
import { readSmtpConfiguration, sendContactMessage } from '@/lib/mailer';
import { isRateLimited } from '@/lib/rate-limit';
import type { ContactApiResponse } from '@/types/contact';

const MAX_BODY_LENGTH = 10000;

const SITE_ORIGIN = 'https://morere.fr';

const SUCCESS_MESSAGE = 'Message envoyé. Merci, je vous répondrai bientôt.';

const GENERIC_ERROR_MESSAGE =
  "Le message n'a pas pu être envoyé. Merci de réessayer plus tard.";

function jsonResponse(
  message: string,
  status: number,
): NextResponse<ContactApiResponse> {
  return NextResponse.json({ message }, { status });
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');

  if (origin === null) {
    return true;
  }

  if (process.env.NODE_ENV === 'development') {
    return true;
  }

  return origin === SITE_ORIGIN || origin === new URL(request.url).origin;
}

function isJsonRequest(request: Request): boolean {
  const contentType = request.headers.get('content-type') ?? '';

  return contentType.toLowerCase().startsWith('application/json');
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse('Requête refusée.', 403);
  }

  if (!isJsonRequest(request)) {
    return jsonResponse('Le format des données est invalide.', 415);
  }

  const clientIp = readClientIp(request.headers);

  if (isRateLimited(clientIp)) {
    return jsonResponse(
      'Trop de messages envoyés. Merci de réessayer dans quelques minutes.',
      429,
    );
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);

  if (contentLength > MAX_BODY_LENGTH) {
    return jsonResponse('Les données envoyées sont trop volumineuses.', 413);
  }

  let rawBody: unknown;

  try {
    const bodyText = await request.text();

    if (bodyText.length > MAX_BODY_LENGTH) {
      return jsonResponse('Les données envoyées sont trop volumineuses.', 413);
    }

    rawBody = JSON.parse(bodyText);
  } catch {
    return jsonResponse('Les données envoyées sont invalides.', 400);
  }

  const parsedBody = contactSchema.safeParse(rawBody);

  if (!parsedBody.success) {
    return jsonResponse('Les données envoyées sont invalides.', 400);
  }

  if (parsedBody.data.website.length > 0) {
    return jsonResponse(SUCCESS_MESSAGE, 200);
  }

  const smtpConfiguration = readSmtpConfiguration();

  if (!smtpConfiguration) {
    console.error('Configuration SMTP incomplète.');

    return jsonResponse(GENERIC_ERROR_MESSAGE, 500);
  }

  try {
    await sendContactMessage(smtpConfiguration, {
      name: parsedBody.data.name,
      email: parsedBody.data.email,
      message: parsedBody.data.message,
    });
  } catch (error) {
    console.error("Erreur lors de l'envoi du message de contact.", error);

    return jsonResponse(GENERIC_ERROR_MESSAGE, 502);
  }

  return jsonResponse(SUCCESS_MESSAGE, 200);
}
