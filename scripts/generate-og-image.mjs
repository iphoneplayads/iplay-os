/**
 * Gera dist/brand/og-iplay.png (1200x630) no build, a partir do logo
 * oficial existente (public/brand/logo-iplay.png), sobre o fundo Noite
 * da identidade. Sem dependências: decoder/encoder PNG mínimos usando
 * apenas node:zlib. O logo é apenas redimensionado e centralizado —
 * nunca redesenhado.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync, deflateSync } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_W = 1200;
const OUT_H = 630;
const BG = [0x0a, 0x0f, 0x0d, 255]; // Noite #0A0F0D

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

/** Decoder PNG mínimo: 8-bit, color types 2 (RGB) e 6 (RGBA), sem interlace. */
function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('og: arquivo fonte não é PNG');
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idat = [];
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const data = buf.subarray(offset + 8, offset + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'IDAT') {
      idat.push(data);
    } else if (type === 'IEND') {
      break;
    }
    offset += 12 + len;
  }
  if (bitDepth !== 8 || interlace !== 0 || (colorType !== 2 && colorType !== 6)) {
    throw new Error(`og: PNG fonte não suportado (depth=${bitDepth} type=${colorType} interlace=${interlace})`);
  }
  const channels = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const pixels = Buffer.alloc(height * stride);
  let pos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[pos++];
    const row = raw.subarray(pos, pos + stride);
    pos += stride;
    const out = pixels.subarray(y * stride, (y + 1) * stride);
    const prev = y > 0 ? pixels.subarray((y - 1) * stride, y * stride) : null;
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? out[x - channels] : 0;
      const b = prev ? prev[x] : 0;
      const c = prev && x >= channels ? prev[x - channels] : 0;
      let v = row[x];
      if (filter === 1) v = (v + a) & 0xff;
      else if (filter === 2) v = (v + b) & 0xff;
      else if (filter === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff;
      } else if (filter !== 0) {
        throw new Error(`og: filtro PNG desconhecido ${filter}`);
      }
      out[x] = v;
    }
  }
  return { width, height, channels, pixels };
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

export function generateOgImage(distDir) {
  const src = decodePng(readFileSync(join(root, 'public', 'brand', 'logo-iplay.png')));
  // Caixa útil do logo (ignora transparência das bordas).
  let minX = src.width;
  let minY = src.height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < src.height; y++) {
    for (let x = 0; x < src.width; x++) {
      const alpha = src.channels === 4 ? src.pixels[(y * src.width + x) * 4 + 3] : 255;
      if (alpha > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const scale = Math.min((OUT_W * 0.72) / cropW, (OUT_H * 0.52) / cropH);
  const drawW = Math.round(cropW * scale);
  const drawH = Math.round(cropH * scale);
  const offX = Math.round((OUT_W - drawW) / 2);
  const offY = Math.round((OUT_H - drawH) / 2);

  const out = Buffer.alloc(OUT_W * OUT_H * 4);
  for (let i = 0; i < OUT_W * OUT_H; i++) {
    out[i * 4] = BG[0];
    out[i * 4 + 1] = BG[1];
    out[i * 4 + 2] = BG[2];
    out[i * 4 + 3] = BG[3];
  }
  // Resize bilinear + composite sobre o fundo.
  for (let y = 0; y < drawH; y++) {
    const sy = minY + ((y + 0.5) / scale - 0.5);
    const y0 = Math.max(minY, Math.floor(sy));
    const y1 = Math.min(maxY, y0 + 1);
    const fy = Math.min(1, Math.max(0, sy - y0));
    for (let x = 0; x < drawW; x++) {
      const sx = minX + ((x + 0.5) / scale - 0.5);
      const x0 = Math.max(minX, Math.floor(sx));
      const x1 = Math.min(maxX, x0 + 1);
      const fx = Math.min(1, Math.max(0, sx - x0));
      const sample = (px, py, ch) => src.pixels[(py * src.width + px) * src.channels + ch];
      const di = ((offY + y) * OUT_W + (offX + x)) * 4;
      const alpha =
        src.channels === 4
          ? (sample(x0, y0, 3) * (1 - fx) * (1 - fy) +
              sample(x1, y0, 3) * fx * (1 - fy) +
              sample(x0, y1, 3) * (1 - fx) * fy +
              sample(x1, y1, 3) * fx * fy) /
            255
          : 1;
      for (let ch = 0; ch < 3; ch++) {
        const v =
          sample(x0, y0, ch) * (1 - fx) * (1 - fy) +
          sample(x1, y0, ch) * fx * (1 - fy) +
          sample(x0, y1, ch) * (1 - fx) * fy +
          sample(x1, y1, ch) * fx * fy;
        out[di + ch] = Math.round(v * alpha + out[di + ch] * (1 - alpha));
      }
      out[di + 3] = 255;
    }
  }
  const outPath = join(distDir, 'brand', 'og-iplay.png');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, encodePng(OUT_W, OUT_H, out));
  console.log(`og: brand/og-iplay.png (${OUT_W}x${OUT_H}) gerado do logo oficial`);
  return outPath;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateOgImage(join(root, 'dist'));
}
