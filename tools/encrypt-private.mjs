// 把私人房源（private/own-homes.json，只在本机、不进 git）用密码加密成 data/private.enc.js。
// 用法：node tools/encrypt-private.mjs
// 密码通过 macOS 对话框输入（隐藏输入，输两次），不会打印出来，也不会写进任何文件。
// 修改私人房源的数据后，重新运行一次即可。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { webcrypto as crypto } from 'node:crypto';
import { extname } from 'node:path';

const SRC = 'private/own-homes.json', OUT = 'data/private.enc.js', ITER = 310000;

function askPassword(msg) {
  const script = `text returned of (display dialog "${msg}" default answer "" with hidden answer with title "Hem2027 私人房源")`;
  return execFileSync('osascript', ['-e', script], { encoding: 'utf8' }).replace(/\n$/, '');
}

const data = JSON.parse(readFileSync(SRC, 'utf8'));
// 封面图直接嵌进加密内容，仓库里不留图片文件
for (const h of data.homes) {
  if (h.photo && !h.photo.startsWith('data:') && existsSync(h.photo)) {
    const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }[extname(h.photo).toLowerCase()] || 'image/jpeg';
    h.photo = `data:${mime};base64,${readFileSync(h.photo).toString('base64')}`;
  }
}

const pw = askPassword('设置查看私人房源的密码');
if (pw.length < 8) { console.error('密码至少 8 个字符'); process.exit(1); }
if (askPassword('再输入一次密码') !== pw) { console.error('两次输入的密码不一致'); process.exit(1); }

const enc = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base,
  { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const plain = enc.encode(JSON.stringify(data));
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));

// 立即解密一次，确认可以还原
const back = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct));
if (back !== JSON.stringify(data)) { console.error('校验失败'); process.exit(1); }

const b64 = u => Buffer.from(u).toString('base64');
writeFileSync(OUT, `/* 私人房源（加密）。明文在 private/own-homes.json（不进 git），用 node tools/encrypt-private.mjs 生成。 */
window.PRIVATE_ENC = ${JSON.stringify({ v: 1, kdf: 'PBKDF2-SHA256', iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) })};
`);
console.log(`已写入 ${OUT}：${data.homes.length} 套私人房源，${ct.length} 字节密文，已校验可解密。`);
