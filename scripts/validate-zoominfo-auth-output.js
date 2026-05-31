#!/usr/bin/env node

const { spawnSync } = require('node:child_process')
const path = require('node:path')

const repoRoot = path.resolve(__dirname, '..')
const cliPath = path.join(repoRoot, 'tools', 'clis', 'zoominfo.js')
const sentinelToken = 'sentinel-live-zoominfo-jwt'

function run(args) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    cwd: repoRoot,
    env: {
      ...process.env,
      ZOOMINFO_ACCESS_TOKEN: sentinelToken,
      ZOOMINFO_USERNAME: '',
      ZOOMINFO_PRIVATE_KEY: '',
    },
    encoding: 'utf8',
  })
}

function assert(condition, message, details = '') {
  if (condition) return
  console.error(message)
  if (details) console.error(details)
  process.exit(1)
}

const auth = run(['auth'])
assert(auth.status === 0, 'auth command failed', auth.stderr || auth.stdout)
assert(!auth.stdout.includes(sentinelToken), 'auth command printed the live token', auth.stdout)
const authJson = JSON.parse(auth.stdout)
assert(authJson.authenticated === true, 'auth command did not report authenticated success', auth.stdout)
assert(!Object.prototype.hasOwnProperty.call(authJson, 'jwt'), 'auth command still includes a jwt field', auth.stdout)

const dryRun = run(['auth', '--dry-run'])
assert(dryRun.status === 0, 'auth dry-run command failed', dryRun.stderr || dryRun.stdout)
assert(!dryRun.stdout.includes(sentinelToken), 'auth dry-run printed the live token', dryRun.stdout)
const dryRunJson = JSON.parse(dryRun.stdout)
assert(dryRunJson.jwt === '***', 'auth dry-run no longer preserves masked jwt output', dryRun.stdout)

console.log('zoominfo auth output validation passed')
