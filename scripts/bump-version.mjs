import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { execSync } from 'node:child_process'

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const packagePath = join(rootDir, 'package.json')
const pkg = JSON.parse(readFileSync(packagePath, 'utf8'))

const current = pkg.version || '0.0.0'
const [major, minor, patch] = current.split('.').map(Number)
const nextVersion = `${major}.${minor}.${(patch || 0) + 1}`

pkg.version = nextVersion
writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`)

process.stdout.write(`Version ${current} → ${nextVersion}\n`)

try {
  execSync('git add package.json', { cwd: rootDir, stdio: 'inherit' })

  if (existsSync(join(rootDir, 'yarn.lock'))) {
    execSync('git add yarn.lock', { cwd: rootDir, stdio: 'inherit' })
  }

  if (existsSync(join(rootDir, 'package-lock.json'))) {
    execSync('git add package-lock.json', { cwd: rootDir, stdio: 'inherit' })
  }

  execSync(`git commit -m "chore: bump version to ${nextVersion}"`, {
    cwd: rootDir,
    stdio: 'inherit',
  })
} catch (error) {
  const message = error instanceof Error ? error.message : String(error)
  process.stderr.write(`Failed to bump version: ${message}\n`)
  process.exit(1)
}

process.stdout.write(`${nextVersion}\n`)
