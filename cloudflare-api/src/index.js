// Campus Flow API - Cloudflare Worker + D1
// Same routes and JSON shapes as json-server, so the React app needs no changes.

const TABLES = {
  courses: ['name', 'code', 'instructor', 'description', 'image'],
  tasks: ['title', 'description', 'courseId', 'dueDate', 'priority', 'status', 'updatedAt'],
}
const PROFILE_COLUMNS = ['name', 'email', 'university', 'theme']

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  })

// keep only the allowed columns that were actually sent
const pick = (body, columns) =>
  Object.fromEntries(columns.filter((c) => body[c] !== undefined).map((c) => [c, body[c]]))

async function readBody(request) {
  try {
    const body = await request.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null
  } catch {
    return null
  }
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS })
    }

    const [resource, id] = new URL(request.url).pathname.split('/').filter(Boolean)

    try {
      if (!resource) return json({ name: 'Campus Flow API', status: 'ok' })
      if (resource === 'profile') return await handleProfile(request, env)
      if (TABLES[resource]) return await handleCollection(request, env, resource, id)
      return json({ error: 'Not found' }, 404)
    } catch (err) {
      console.error(err)
      return json({ error: 'Server error' }, 500)
    }
  },
}

// ---------- courses and tasks ----------
async function handleCollection(request, env, table, id) {
  const columns = TABLES[table] // table name comes from our own whitelist
  const { method } = request

  if (method === 'GET') {
    if (!id) {
      const { results } = await env.DB.prepare(`SELECT * FROM ${table} ORDER BY rowid`).all()
      return json(results)
    }
    const row = await env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(id).first()
    return row ? json(row) : json({ error: 'Not found' }, 404)
  }

  if (method === 'POST') {
    const body = await readBody(request)
    if (!body) return json({ error: 'Invalid JSON body' }, 400)

    const data = pick(body, columns)
    const newId = crypto.randomUUID().slice(0, 8)
    const keys = ['id', ...Object.keys(data)]
    const values = [newId, ...Object.values(data)]

    await env.DB.prepare(
      `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${keys.map(() => '?').join(', ')})`
    )
      .bind(...values)
      .run()

    const row = await env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(newId).first()
    return json(row, 201)
  }

  if ((method === 'PATCH' || method === 'PUT') && id) {
    const body = await readBody(request)
    if (!body) return json({ error: 'Invalid JSON body' }, 400)

    const existing = await env.DB.prepare(`SELECT id FROM ${table} WHERE id = ?`).bind(id).first()
    if (!existing) return json({ error: 'Not found' }, 404)

    const data = pick(body, columns)
    const keys = Object.keys(data)
    if (keys.length > 0) {
      await env.DB.prepare(`UPDATE ${table} SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`)
        .bind(...Object.values(data), id)
        .run()
    }

    const row = await env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(id).first()
    return json(row)
  }

  if (method === 'DELETE' && id) {
    // deleting a course also removes its tasks
    if (table === 'courses') {
      await env.DB.prepare('DELETE FROM tasks WHERE courseId = ?').bind(id).run()
    }
    const result = await env.DB.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run()
    return result.meta.changes > 0 ? json({}) : json({ error: 'Not found' }, 404)
  }

  return json({ error: 'Method not allowed' }, 405)
}

// ---------- profile (a single object) ----------
async function handleProfile(request, env) {
  const select = `SELECT ${PROFILE_COLUMNS.join(', ')} FROM profile WHERE id = 1`

  if (request.method === 'GET') {
    const row = await env.DB.prepare(select).first()
    return row ? json(row) : json({ error: 'Not found' }, 404)
  }

  if (request.method === 'PATCH' || request.method === 'PUT') {
    const body = await readBody(request)
    if (!body) return json({ error: 'Invalid JSON body' }, 400)

    const data = pick(body, PROFILE_COLUMNS)
    const keys = Object.keys(data)
    if (keys.length > 0) {
      await env.DB.prepare(`UPDATE profile SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = 1`)
        .bind(...Object.values(data))
        .run()
    }
    return json(await env.DB.prepare(select).first())
  }

  return json({ error: 'Method not allowed' }, 405)
}
