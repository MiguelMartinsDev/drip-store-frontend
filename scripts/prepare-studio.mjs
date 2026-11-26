// Recortes editoriais das fotos acadêmicas 700 × 570. Nenhuma imagem do Figma é usada em runtime.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const masks = [
  'M94 278 L117 251 119 245 153 201 168 192 191 173 Q202 155 212 161 Q244 182 270 184 L292 189 Q283 127 298 102 Q304 95 320 100 L339 104 Q350 111 359 143 L367 169 Q380 169 395 186 L424 213 451 221 Q482 213 494 246 L511 253 520 262 531 286 526 307 527 334 536 365 Q535 372 515 381 L479 398 Q436 416 401 423 L376 430 386 443 Q397 454 385 481 Q379 498 363 492 Q303 467 269 441 L144 333 139 328 Q109 302 94 283 Z',
  'M158 488 Q158 476 168 469 Q174 451 203 434 L246 410 Q264 397 278 397 L289 384 303 383 317 371 331 370 342 355 350 352 354 339 365 337 372 322 381 317 Q390 290 405 296 L418 304 Q429 290 445 298 L470 311 Q497 289 521 273 Q548 260 561 282 L571 326 573 340 Q582 375 582 410 L585 447 Q588 470 559 477 L435 502 Q342 539 265 535 Q193 535 159 516 Z',
  'M40 370 Q42 346 53 330 Q61 312 86 310 Q164 306 201 292 L207 276 218 265 232 268 244 256 260 257 278 246 293 241 307 249 318 233 333 231 339 224 352 214 375 213 385 207 397 182 407 159 410 148 422 132 428 126 Q438 87 475 89 Q491 88 511 101 Q548 125 594 137 Q610 142 624 136 Q637 135 638 151 L644 156 645 166 653 169 657 218 651 224 657 253 662 277 665 320 668 369 668 379 672 420 Q673 444 645 449 Q560 461 466 459 Q306 468 209 462 Q110 447 62 419 Q40 404 40 370 Z',
  'M95 416 Q106 397 129 374 L157 346 168 335 181 327 190 308 199 301 203 284 213 273 213 254 216 243 215 231 220 227 220 211 Q198 196 204 173 Q208 149 237 158 L249 162 260 149 271 145 294 150 313 142 Q325 135 339 153 L349 162 Q365 174 359 207 L352 227 361 249 373 276 Q381 299 367 323 L343 359 363 358 373 352 391 350 403 340 418 338 431 326 448 313 416 315 414 306 418 298 413 291 Q421 278 446 260 L459 249 471 249 485 229 Q494 224 508 230 L559 236 578 232 584 236 579 262 576 276 Q591 298 598 327 L610 375 615 402 Q618 417 607 419 L505 426 502 431 499 426 369 437 Q330 435 305 424 Q260 454 165 458 Q110 459 97 452 Q91 449 95 416 Z',
  'M175 397 Q177 388 187 376 Q193 358 213 338 L231 317 243 293 247 289 245 281 253 273 261 270 264 257 273 252 274 223 276 205 Q264 194 251 190 L250 181 Q244 168 250 157 Q259 146 267 157 Q278 173 279 189 L286 194 Q286 177 301 176 L304 165 Q316 161 335 166 L358 168 Q366 165 368 154 L371 134 Q373 126 389 122 L406 118 Q416 116 423 126 L443 151 452 167 470 191 483 209 Q495 222 494 236 Q494 250 475 270 L445 300 431 312 416 335 401 349 393 360 386 359 380 371 365 385 357 394 344 399 337 398 335 405 311 415 297 417 293 422 272 424 264 427 243 428 230 430 Q201 429 186 419 Q176 410 175 397 Z',
];
const root = new URL('../public/catalog/', import.meta.url);
await mkdir(new URL('studio/', root), { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  for (const [i, mask] of masks.entries()) {
    const photo = await readFile(new URL(`produc-image-${i + 1}.jpeg`, root));
    const result = await page.evaluate(
      async ({ image, mask, angle }) => {
        const img = new Image();
        img.src = image;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1000;
        const ctx = canvas.getContext('2d');
        ctx.translate(500, 500);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.translate(-350, -285);
        ctx.clip(new Path2D(mask));
        ctx.drawImage(img, 0, 0);
        const pixels = ctx.getImageData(0, 0, 1000, 1000).data;
        let x1 = 1000,
          y1 = 1000,
          x2 = 0,
          y2 = 0;
        for (let y = 0; y < 1000; y++)
          for (let x = 0; x < 1000; x++)
            if (pixels[(y * 1000 + x) * 4 + 3]) {
              x1 = Math.min(x, x1);
              x2 = Math.max(x, x2);
              y1 = Math.min(y, y1);
              y2 = Math.max(y, y2);
            }
        const out = document.createElement('canvas');
        out.width = x2 - x1 + 5;
        out.height = y2 - y1 + 5;
        out.getContext('2d').drawImage(canvas, -x1 + 2, -y1 + 2);
        return out.toDataURL('image/webp', 0.96).split(',')[1];
      },
      { image: `data:image/jpeg;base64,${photo.toString('base64')}`, mask, angle: i === 4 ? 20 : 0 }
    );
    await writeFile(new URL(`studio/model-${i + 1}.webp`, root), Buffer.from(result, 'base64'));
  }
} finally {
  await browser.close();
}
