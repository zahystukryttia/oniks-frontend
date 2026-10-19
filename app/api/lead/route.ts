import { NextResponse } from 'next/server';

// KeyCRM OpenAPI v1: POST /pipelines/cards. Only `contact` is required; pipeline_id/source_id are optional
// (the first pipeline is used when pipeline_id is omitted). Limit: 20 requests/min per API key.
const KEYCRM_CARDS_URL = 'https://openapi.keycrm.app/v1/pipelines/cards';

type TLeadBody = {
  website?: string;
  name?: string;
  phone?: string;
  company?: string;
  objectType?: string;
  peopleCount?: number | string;
  city?: string;
  message?: string;
};

export async function POST(req: Request) {
  const apiKey = process.env.KEYCRM_API_KEY;
  if (!apiKey) {
    console.error('[lead] KEYCRM_API_KEY is not set');
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  let body: TLeadBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = body.name?.trim();
  const phone = body.phone?.trim();

  // Honeypot filled or required fields missing — silently ignore bots.
  if (body.website || !name || !phone) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const comment = [
    body.company && `Компанія: ${body.company}`,
    body.city && `Місто: ${body.city}`,
    body.objectType && `Тип обʼєкта: ${body.objectType}`,
    body.peopleCount && `Кількість людей: ${body.peopleCount}`,
    body.message && `Повідомлення: ${body.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  const pipelineId = process.env.KEYCRM_PIPELINE_ID;
  const sourceId = process.env.KEYCRM_SOURCE_ID;
  const statusId = process.env.KEYCRM_STATUS_ID;

  try {
    const res = await fetch(KEYCRM_CARDS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        title: `Заявка з сайту: ${name}`,
        ...(pipelineId && { pipeline_id: Number(pipelineId) }),
        ...(sourceId && { source_id: Number(sourceId) }),
        manager_comment: comment,
        contact: { full_name: name, phone },
      }),
    });

    if (!res.ok) {
      console.error('[lead] KeyCRM error', res.status, await res.text());
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    // POST /pipelines/cards has no status_id field (cards land in the first status), so move the card explicitly.
    if (statusId) {
      const card = await res.json().catch(() => null);
      if (card?.id && card.status_id !== Number(statusId)) {
        const moveRes = await fetch(`${KEYCRM_CARDS_URL}/${card.id}`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ status_id: Number(statusId) }),
        });
        if (!moveRes.ok) {
          console.error('[lead] KeyCRM status update error', moveRes.status, await moveRes.text());
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[lead] KeyCRM request failed', error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
