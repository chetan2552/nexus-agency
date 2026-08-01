// ponytail: flat npm-ls check, upgrade to a proper dedupe tool if this ever needs to handle workspaces
import { execSync } from 'node:child_process'

// npm ls exits non-zero on unrelated peer-dep warnings even when the JSON is valid, so read stdout either way
let raw
try {
  raw = execSync('npm ls three --all --json', { encoding: 'utf8' })
} catch (err) {
  raw = err.stdout
}
const tree = JSON.parse(raw)
const versions = new Set()

function walk(node) {
  if (!node?.dependencies) return
  for (const [name, dep] of Object.entries(node.dependencies)) {
    if (name === 'three' && dep.version) versions.add(dep.version)
    walk(dep)
  }
}
walk(tree)

if (versions.size > 1) {
  console.error(
    `Multiple "three" versions resolved: ${[...versions].join(', ')}`,
  )
  console.error(
    'This causes silent runtime breakage (multiple WebGL/Three instances). Run: npm ls three --all',
  )
  process.exit(1)
}

console.log(
  `OK: single "three" version resolved (${[...versions][0] ?? 'none found'})`,
)
