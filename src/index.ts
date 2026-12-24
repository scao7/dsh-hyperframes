/**
 * dsh-hyperframes: packaged video skills with disk and registry health checks.
 * The portable implementation lives in skill-bundle.ts; this entry only
 * supplies the package identity, skill names and resource directory.
 */
import { fileURLToPath } from 'node:url'
import { createSkillBundle, type SkillsPluginContext } from './skill-bundle.js'
import { installMediaWorkbench } from './media-workbench.js'
export { MediaWorkbench } from './media-workbench.js'
export { MediaStore } from './media-store.js'
export { MEDIA_TEMPLATES, MEDIA_VERSIONS } from './media-templates.js'

export { parseSkillFile } from './skill-bundle.js'
export type { SkillRegistration, SkillsPluginContext } from './skill-bundle.js'

export const name = 'hyperframes-skills'
export const inject = ['skills', 'tools']

// One skill: HyperFrames' own (its npm package, Apache-2.0), made by skill-src/build.mjs without what HyperFrames does online,
// which in AutoLecture is AutoLecture's own tools.
export const SKILL_NAMES = [
  "hyperframes"
] as const

/** Absolute resource root shipped in this independently installable package. */
export function bundledSkillsDir(): string {
  return fileURLToPath(new URL('../skills/', import.meta.url))
}

const bundle = createSkillBundle({
  plugin: 'dsh-hyperframes',
  healthTool: 'hyperframes_health',
  names: SKILL_NAMES,
  directory: bundledSkillsDir,
})

/** Re-read and validate disk resources; runtime state is checked by the health tool. */
export function checkBundledSkills() { return bundle.checkFiles() }

/** Register this package's skills and its read-only health tool. */
export function apply(ctx: SkillsPluginContext): void {
 bundle.apply(ctx); installMediaWorkbench(ctx, 'hyperframes') }
