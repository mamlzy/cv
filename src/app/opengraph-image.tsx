import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';

import { site } from '@/lib/site';

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const photo = await sharp(join(process.cwd(), 'public/me.jpeg'))
  .resize(320, 320)
  .jpeg()
  .toBuffer();
const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 80,
        background: '#ffffff',
        color: '#09090b',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 660 }}>
        <div style={{ fontSize: 68, lineHeight: 1.1 }}>{site.name}</div>
        <div style={{ marginTop: 24, fontSize: 36, color: '#71717a' }}>
          {site.jobTitle}
        </div>
        <div style={{ marginTop: 12, fontSize: 28, color: '#71717a' }}>
          TypeScript, Next.js, React, Node.js
        </div>
      </div>
      {/* ImageResponse cannot render next/image. */}
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img
        src={photoSrc}
        alt=''
        width={320}
        height={320}
        style={{ borderRadius: 40 }}
      />
    </div>,
    size
  );
}
