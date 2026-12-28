import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'

const ci = process.env.CI?.trim().toLowerCase()
if (ci && ci !== '0' && ci !== 'false')
  process.exit(0)

const root = path.resolve(import.meta.dirname, '..')
if (!existsSync(path.join(root, '.git')))
  process.exit(0)

const binName = process.platform === 'win32' ? 'lefthook.cmd' : 'lefthook'
const binPath = path.join(root, 'node_modules', '.bin', binName)
if (!existsSync(binPath))
  process.exit(0)

execFileSync(binPath, ['install'], {
  cwd: root,
  stdio: 'inherit',
})
