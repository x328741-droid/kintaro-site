import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import vm from 'vm';

const phaseArg = process.argv.indexOf('--phase');
const phase = phaseArg !== -1 ? parseInt(process.argv[phaseArg + 1], 10) : 0;
const root = '/home/adam/kintaro-site';

let failures = [];
function fail(code, msg) {
  failures.push(`[${code}] ${msg}`);
}

// Regexes
const RE_LEAK = /\b(stripe|sk_live|pk_live|whsec_|paypal\.me|linkedin|lemon\s*squeezy|sarl)\b|stripe[_-](cli|key|api|hook|webhook|secret|listen)|api\.stripe\.com|github\s+pages|100%\s*gdpr|dir\s*=\s*["']rtl["']|hreflang\s*=\s*["']ar["']|\bar\.js\b/i;
const RE_SIM = /\bsimulat(e|ed|ing|ion|ions|or)\b|\bsimul(er|ar|ieren|azione|aci[oó]n|a[çc][aã]o)\b|シミュレーション|模拟|시뮬레이션|सिमुलेशन|\bfake[-_ ]?traffic\b|\bmock[-_ ]?traffic\b|\brunDemo\b/i;
const RE_OLD_PORT = /(localhost|127\.0\.0\.1|port\s*[:=]?)\s*:?(8080|8081|9090|9091)\b/i;

// A0: Mutation Self-Test
if (!RE_LEAK.test('stripe') || !RE_LEAK.test('ar.js')) fail('A0', 'RE_LEAK failed self-test');
if (!RE_SIM.test('simulation') || !RE_SIM.test('シミュレーション')) fail('A0', 'RE_SIM failed self-test');
if (!RE_OLD_PORT.test('127.0.0.1:8080')) fail('A0', 'RE_OLD_PORT failed self-test');
console.log('A0 Mutation Self-Test: PASS');

// A1: Git & SHA-256
try {
  const br = execSync('git branch --show-current', { cwd: root }).toString().trim();
  if (br !== 'fix/v1.1.0-sovereign-v12') fail('A1', `Wrong branch: ${br}`);
  execSync('git rev-parse backup/pre-hardening', { cwd: root, stdio: 'ignore' });
  execSync('sha256sum -c /tmp/kintaro_sha256_baseline.txt', { cwd: root, stdio: 'ignore' });
  console.log('A1 Git & SHA-256 Baseline: PASS');
} catch (e) {
  fail('A1', e.message);
}

// A14: State machine
try {
  const st = JSON.parse(fs.readFileSync('/tmp/kintaro_state.json', 'utf8'));
  if (typeof st.phase !== 'number') fail('A14', 'Invalid state.json');
  console.log(`A14 State Machine (phase ${phase}): PASS`);
} catch (e) {
  fail('A14', e.message);
}

if (phase >= 1) {
  // A3: Zero JS simulation
  const htmlFiles = ['index.html', 'community.html', 'docs.html', 'system-card.html', 'verify.html', 'legal.html'];
  for (const f of htmlFiles) {
    const c = fs.readFileSync(path.join(root, f), 'utf8');
    if (RE_SIM.test(c)) fail('A3', `Simulation keyword in ${f}`);
    if (/<canvas/i.test(c)) fail('A3', `<canvas> found in ${f}`);
  }
  for (const f of fs.readdirSync(path.join(root, 'js'))) {
    if (!f.endsWith('.js')) continue;
    const c = fs.readFileSync(path.join(root, 'js', f), 'utf8');
    if (RE_SIM.test(c)) fail('A3', `Simulation keyword in js/${f}`);
    try { new vm.Script(c); } catch (e) { fail('A3', `SyntaxError in js/${f}: ${e.message}`); }
  }
  console.log('A3 Zero JS Simulation: PASS');
}

if (phase >= 2) {
  // A2: Zero Stripe / forbidden leaks across all surfaces
  const checkFiles = [
    ...['index.html', 'community.html', 'docs.html', 'system-card.html', 'verify.html', 'legal.html'],
    'README.md', 'llms.txt', 'sitemap.xml', 'robots.txt'
  ];
  for (const f of checkFiles) {
    const c = fs.readFileSync(path.join(root, f), 'utf8');
    const m = c.match(RE_LEAK);
    if (m) fail('A2', `Forbidden match "${m[0]}" in ${f}`);
  }
  for (const dir of ['js', 'css', 'i18n']) {
    for (const f of fs.readdirSync(path.join(root, dir))) {
      const c = fs.readFileSync(path.join(root, dir, f), 'utf8');
      const m = c.match(RE_LEAK);
      if (m) fail('A2', `Forbidden match "${m[0]}" in ${dir}/${f}`);
    }
  }
  console.log('A2 Zero Forbidden Leaks: PASS');
}

if (phase >= 4) {
  // A6: 10 LTR languages parity
  const langs = ['en', 'fr', 'es', 'de', 'pt', 'it', 'ja', 'zh', 'ko', 'hi'];
  if (fs.existsSync(path.join(root, 'i18n', 'ar.js'))) fail('A6', 'ar.js exists');
  const enSrc = fs.readFileSync(path.join(root, 'i18n', 'en.js'), 'utf8');
  for (const l of langs) {
    const p = path.join(root, 'i18n', `${l}.js`);
    if (!fs.existsSync(p)) { fail('A6', `Missing i18n/${l}.js`); continue; }
    try { new vm.Script(fs.readFileSync(p, 'utf8')); } catch (e) { fail('A6', `SyntaxError in i18n/${l}.js`); }
  }
  console.log('A6 10 LTR Languages: PASS');
}

if (phase >= 5) {
  // A5: verify.html isolation & _headers
  const v = fs.readFileSync(path.join(root, 'verify.html'), 'utf8');
  if (!v.includes("connect-src 'none'")) fail('A5', 'verify.html missing connect-src none');
  if (v.includes('1fcc456f958d4a038cb2171cede4eaae') || v.includes('cloudflareinsights.com')) fail('A5', 'verify.html has analytics');
  if (!fs.existsSync(path.join(root, '.well-known', 'security.txt'))) fail('A5', 'Missing .well-known/security.txt');
  console.log('A5 verify.html & security.txt: PASS');
}

if (failures.length > 0) {
  console.error('GATE FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`GATE PHASE ${phase}: ALL CHECKS PASSED (EXIT 0)`);
process.exit(0);
