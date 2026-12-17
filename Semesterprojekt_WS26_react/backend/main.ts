import { werke } from './data.ts'
import type { Werk } from './data.ts'

const PORT = 8000

const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

function textResponse(text: string, status: number): Response {
  return new Response(text, {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

function istWerkdaten(value: unknown): value is Omit<Werk, 'id'> {
  if (typeof value !== 'object' || value === null) return false
  const daten = value as Record<string, unknown>

  return (
    typeof daten.titel === 'string' &&
    daten.titel.trim() !== '' &&
    typeof daten.genre === 'string' &&
    typeof daten.autor === 'string' &&
    typeof daten.review === 'string' &&
    typeof daten.gelesen === 'boolean' &&
    typeof daten.imBesitz === 'boolean' &&
    typeof daten.rating === 'number' &&
    Number.isFinite(daten.rating) &&
    (daten.art === 'Buch' || daten.art === 'Film')
  )
}

Deno.serve({ port: PORT, onListen: () => console.log(`API läuft auf http://localhost:${PORT}`) }, async (request: Request): Promise<Response> => {
  const url = new URL(request.url)

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders })
  }

  if (url.pathname === '/werke' && request.method === 'GET') {
    return jsonResponse(werke)
  }

  if (url.pathname === '/werke' && request.method === 'POST') {
    let daten: unknown
    try {
      daten = await request.json()
    } catch {
      return textResponse('Ungültiges JSON.', 400)
    }

    if (!istWerkdaten(daten)) {
      return textResponse('Ungültige Werkdaten. Titel ist erforderlich.', 400)
    }

    const neuesWerk: Werk = {
      id: Math.max(0, ...werke.map((werk) => werk.id)) + 1,
      titel: daten.titel.trim(),
      genre: daten.genre.trim(),
      autor: daten.autor.trim(),
      review: daten.review.trim(),
      gelesen: daten.gelesen,
      imBesitz: daten.imBesitz,
      rating: Math.min(5, Math.max(1, Math.round(daten.rating))),
      art: daten.art,
    }

    werke.push(neuesWerk)
    return jsonResponse(neuesWerk, 201)
  }

  const deleteMatch = url.pathname.match(/^\/werke\/(\d+)$/)
  if (deleteMatch && request.method === 'DELETE') {
    const id = Number(deleteMatch[1])
    const index = werke.findIndex((werk) => werk.id === id)

    if (index === -1) {
      return textResponse('Werk nicht gefunden.', 404)
    }

    werke.splice(index, 1)
    return new Response(null, { status: 204, headers: corsHeaders })
  }

  return textResponse('Nicht gefunden.', 404)
})
