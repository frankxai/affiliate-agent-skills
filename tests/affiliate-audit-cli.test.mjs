import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

test('the placement audit distinguishes zero visitors, missing traffic and missing inputs', t => {
  const dir = mkdtempSync(join(tmpdir(), 'affiliate-audit-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  writeFileSync(join(dir, 'measured.md'), 'Example tool')
  writeFileSync(join(dir, 'unknown.mdx'), 'Example tool')
  mkdirSync(join(dir, 'social'))
  writeFileSync(join(dir, 'social', 'measured.md'), 'Example tool')
  const traffic = join(dir, 'traffic.json')
  writeFileSync(traffic, JSON.stringify({ pages: [{ path: '/measured', visitors: 0 }] }))
  const catalog = join(dir, 'catalog.json')
  writeFileSync(catalog, JSON.stringify({ programs: [{ tool: 'Example tool', status: 'active', hasProgram: true }] }))
  const run = (...args) => spawnSync(process.execPath, ['scripts/affiliate-audit.mjs', '--catalog=' + catalog, ...args], { encoding: 'utf8' })
  const report = run('--content=' + dir, '--traffic=' + traffic)
  assert.equal(report.status, 0)
  assert.match(report.stdout, /\x60measured\x60 \| 0 \|/)
  assert.match(report.stdout, /\x60unknown\x60 \| Unknown \|/)
  assert.match(report.stdout, /\| 0 \| 1\/3 \| 3 \|/)
  writeFileSync(traffic, JSON.stringify({ pages: [{ path: '/blog/measured', visitors: 9 }] }))
  const blog = run('--content=' + dir, '--traffic=' + traffic)
  assert.match(blog.stdout, /\x60social\/measured\x60 \| Unknown \|/)
  assert.match(blog.stdout, /\| 9 \| 1\/3 \| 3 \|/)
  mkdirSync(join(dir, 'blog'))
  writeFileSync(join(dir, 'blog', 'measured.md'), 'Example tool')
  const nested = run('--content=' + dir, '--traffic=' + traffic)
  assert.match(nested.stdout, /\x60measured\x60 \| Unknown \|/)
  assert.match(nested.stdout, /\| 9 \| 1\/4 \| 4 \|/)
  assert.equal(run('--content=' + join(dir, 'absent')).status, 2)
  assert.equal(run('--content=' + dir, '--traffic=' + join(dir, 'absent')).status, 2)
})
