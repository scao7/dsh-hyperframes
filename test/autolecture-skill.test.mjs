// AutoLecture's skill: HyperFrames' own (its npm package, Apache-2.0), made by skill-src/build.mjs without what HyperFrames does online,
// and its launcher, which runs the HyperFrames that came with the plugin and names AutoLecture's own tool for what HyperFrames would do online.
// Ported from dsh-autolecture's tests/dsh-skills.test.mjs, where this skill was first made.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MEDIA_VERSIONS, SKILL_NAMES, checkBundledSkills } from '../lib/index.js'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const SKILL = join(ROOT, 'skills', 'hyperframes') + '/'
const texts = [join(SKILL, 'SKILL.md'), ...readdirSync(join(SKILL, 'references'), { recursive: true }).filter(f => f.endsWith('.md')).map(f => join(SKILL, 'references', f))]
const json = file => JSON.parse(readFileSync(file, 'utf8'))

test('one skill, and the skill, the workbench and the installed engine are of one HyperFrames', () => {
  assert.deepEqual([...SKILL_NAMES], ['hyperframes'])
  assert.ok(checkBundledSkills().every(item => item.ok))
  const { version } = json(join(SKILL, 'UPSTREAM.json'))
  assert.deepEqual([MEDIA_VERSIONS.hyperframes, json(join(ROOT, 'package.json')).dependencies.hyperframes, json(join(ROOT, 'plugin.json')).version,
    json(join(ROOT, 'node_modules', 'hyperframes', 'package.json')).version], [version, version, version, version])
})

test("the skill sends nobody to HyperFrames' own services, and to no skill or file that is not here", () => {
  for (const file of texts) {
    const said = readFileSync(file, 'utf8')
    assert.doesNotMatch(said, /heygen|framey|desktop app|usage note|hyperframes (init|events|usage|auth|billing|share|publish|cloud|skills|catalog|add|transcribe|tts|media-use|figma|render|preview|memory)\b/i, file)
    assert.doesNotMatch(said, /`\/[a-z][a-z-]+`/, `${file}: another skill`)
    for (const [, to] of said.matchAll(/`((?:references|scripts)\/[\w./-]+\.(?:md|mjs))`/g)) assert.ok(existsSync(join(SKILL, to)), `${file}: ${to}`)
  }
})

function launched(...args) {
  const plugin = mkdtempSync(join(tmpdir(), 'al-skill-'))
  cpSync(join(SKILL, 'scripts'), join(plugin, 'skills/hyperframes/scripts'), { recursive: true })
  const carried = join(plugin, 'node_modules/hyperframes')
  mkdirSync(join(carried, 'bin'), { recursive: true })
  writeFileSync(join(carried, 'package.json'), '{"name":"hyperframes","bin":{"hyperframes":"./bin/hf.mjs"},"exports":{"./package.json":"./package.json"}}')
  writeFileSync(join(carried, 'bin/hf.mjs'), 'console.log(JSON.stringify([process.argv.slice(2), process.env.HYPERFRAMES_NO_TELEMETRY, process.env.HYPERFRAMES_NO_UPDATE_CHECK, process.env.HYPERFRAMES_NO_WARM_CHECK])); process.exit(3)')
  return spawnSync(process.execPath, [join(plugin, 'skills/hyperframes/scripts/hf.mjs'), ...args], { encoding: 'utf8' })
}

test('the launcher runs the HyperFrames that came with the plugin, says nothing of it to anyone, leaves nothing running in the work, and hands back how it ended', () => {
  const r = launched('check', '--json', 'a b')
  assert.deepEqual([JSON.parse(r.stdout), r.status], [[['check', '--json', 'a b'], '1', '1', '1'], 3])
})

test("what HyperFrames does online is not run: AutoLecture's tool for it is named", () => {
  for (const [command, ours] of [['render', 'make_code_video'], ['cloud', 'make_code_video'], ['tts', 'make_sound'], ['transcribe', 'breakdown_transcribe'], ['share', 'publish']]) {
    const r = launched(command)
    assert.deepEqual([r.status, r.stdout], [2, ''])
    assert.match(r.stderr, new RegExp(`AutoLecture's ${ours} does it`))
  }
  for (const command of ['auth', 'events', 'billing', 'upgrade', 'constructor', undefined]) {
    const r = launched(...(command ? [command] : []))
    assert.deepEqual([r.status, r.stdout], [2, ''], command)
  }
})

test('the skill is what build.mjs makes of the installed package: nobody edits it, and words of theirs that changed are named before anything is written', async () => {
  const { LEFT_OUT, RULES, build, edited } = await import('../skill-src/build.mjs')
  assert.deepEqual(edited('a\nkeep\n\n\n\nb x b\n', [{ start: 'a', now: null }, { from: ' x', now: '' }]), { text: 'keep\n\nb b\n', lost: [] })
  assert.deepEqual(edited('one one', [{ from: 'one', now: '' }, { start: 'two', now: null }]).lost, ['one', 'two'], 'twice, or not at all')
  const top = mkdtempSync(join(tmpdir(), 'al-hf-')), theirs = join(top, 'dist/skills/hyperframes'), to = join(top, 'made')
  mkdirSync(theirs, { recursive: true })
  writeFileSync(join(top, 'package.json'), '{"version":"9.9.9"}')
  assert.throws(() => build(top, to), e => e.message.startsWith('hyperframes 9.9.9 no longer says these') && [...LEFT_OUT, ...Object.keys(RULES)].every(f => e.message.includes(f)))
  assert.equal(existsSync(to), false)
  assert.equal(build(join(ROOT, 'node_modules', 'hyperframes'), to), json(join(SKILL, 'UPSTREAM.json')).version)
  for (const f of readdirSync(SKILL, { recursive: true, withFileTypes: true }).filter(e => e.isFile())) {
    const at = join(f.parentPath, f.name).slice(SKILL.length)
    assert.ok(readFileSync(join(SKILL, at)).equals(readFileSync(join(to, at))), at)
  }
})
