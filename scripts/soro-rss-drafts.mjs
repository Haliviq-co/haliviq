#!/usr/bin/env node
// Pull new Soro articles from its RSS feed and save them as raw drafts in drafts/soro/.
// Drafts are NOT published: nothing under drafts/ is imported by the site.
// A person (or Claude) rewrites each draft into lib/blog/*.ts before it goes live.
//
// Usage:  SORO_RSS_URL=... node scripts/soro-rss-drafts.mjs
//         node scripts/soro-rss-drafts.mjs --file feed.xml   (offline test)
// Output: prints the slugs it wrote, one per line, after "NEW:".

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const DRAFT_DIR = join(ROOT, 'drafts', 'soro')
const SEEN_FILE = join(DRAFT_DIR, 'seen.json')
const BLOG_DIR = join(ROOT, 'lib', 'blog')
const SINCE = Date.parse(process.env.SORO_SINCE || '2026-12-21T00:00:00Z')

async function loadFeed() {
  const i = process.argv.indexOf('--file')
  if (i > -1) return readFileSync(process.argv[i + 1], 'utf8')
  const url = process.env.SORO_RSS_URL
  if (!url) {
    console.error('SORO_RSS_URL is not set')
    process.exit(1)
  }
  const res = await fetch(url, { headers: { 'User-Agent': 'haliviq-drafts-bot' } })
  if (!res.ok) {
    // Never print the URL: it contains a private token.
    console.error(`Feed request failed: HTTP ${res.status}`)
    process.exit(1)
  }
  return res.text()
}

const decode = (s) =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&')
    .trim()

function tag(xml, name) {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))
  return m ? decode(m[1].trim()) : ''
}

function allTags(xml, name) {
  return [...xml.matchAll(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'gi'))].map((m) => decode(m[1].trim()))
}

function slugFrom(link, title) {
  try {
    const last = new URL(link).pathname.split('/').filter(Boolean).pop()
    if (last) return decodeURIComponent(last).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '')
  } catch {}
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80)
}

function publishedSlugs() {
  const slugs = new Set()
  if (!existsSync(BLOG_DIR)) return slugs
  for (const f of readdirSync(BLOG_DIR)) {
    if (!f.endsWith('.ts')) continue
    for (const m of readFileSync(join(BLOG_DIR, f), 'utf8').matchAll(/slug:\s*['"`]([^'"`]+)['"`]/g)) slugs.add(m[1])
  }
  return slugs
}

const yaml = (s) => JSON.stringify(s ?? '')

const xml = await loadFeed()
const items = xml.split(/<item[\s>]/i).slice(1).map((s) => s.split(/<\/item>/i)[0])
mkdirSync(DRAFT_DIR, { recursive: true })
const seen = new Set(existsSync(SEEN_FILE) ? JSON.parse(readFileSync(SEEN_FILE, 'utf8')) : [])
const live = publishedSlugs()
const written = []

for (const it of items) {
  const title = tag(it, 'title')
  const link = tag(it, 'link')
  const guid = tag(it, 'guid') || link || title
  if (!title || seen.has(guid)) continue
  // Skip articles from before the pipeline existed (those were copied over by hand).
  const pub = Date.parse(tag(it, 'pubDate'))
  if (!Number.isNaN(pub) && pub < SINCE) continue
  const slug = slugFrom(link, title) || `draft-${Date.now()}`
  seen.add(guid)
  if (live.has(slug) || existsSync(join(DRAFT_DIR, `${slug}.md`))) continue

  const body = tag(it, 'content:encoded') || tag(it, 'description')
  const md = [
    '---',
    `title: ${yaml(title)}`,
    `soro_link: ${yaml(link)}`,
    `soro_guid: ${yaml(guid)}`,
    `pub_date: ${yaml(tag(it, 'pubDate'))}`,
    `categories: ${JSON.stringify(allTags(it, 'category'))}`,
    `summary: ${yaml(tag(it, 'description').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300))}`,
    'status: raw-soro-draft   # rewrite into lib/blog/*.ts before publishing',
    '---',
    '',
    body,
    '',
  ].join('\n')
  writeFileSync(join(DRAFT_DIR, `${slug}.md`), md)
  written.push(slug)
}

writeFileSync(SEEN_FILE, JSON.stringify([...seen].sort(), null, 2) + '\n')
console.log(`Feed items: ${items.length}. New drafts: ${written.length}.`)
console.log('NEW:\n' + written.join('\n'))
