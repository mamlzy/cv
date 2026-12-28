import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { IconWorld } from '@tabler/icons-react';
import sharp from 'sharp';

import { socialMedias } from '@/data';
import { site } from '@/lib/site';

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const colors = {
  background: '#ffffff',
  foreground: '#09090b',
  muted: '#71717a',
  border: '#e4e4e7',
};

// ImageResponse cannot read the WOFF2 files that next/font serves.
const loadFont = (file: string) =>
  readFile(join(process.cwd(), 'src/assets/fonts', file));

const [interRegular, interBold, geistMono, photo] = await Promise.all([
  loadFont('inter-latin-400-normal.woff'),
  loadFont('inter-latin-700-normal.woff'),
  loadFont('geist-mono-latin-400-normal.woff'),
  sharp(join(process.cwd(), 'public/me.jpeg'))
    .resize(300, 300)
    .jpeg({ quality: 90 })
    .toBuffer(),
]);
const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px 64px',
        borderBottom: `16px solid ${colors.foreground}`,
        background: colors.background,
        color: colors.foreground,
        fontFamily: 'Inter',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 690 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: 'Geist Mono',
              fontSize: 30,
              lineHeight: 1.45,
              color: colors.muted,
            }}
          >
            {site.tagline}
          </div>
        </div>
        {/* ImageResponse cannot render next/image. */}
        {/* oxlint-disable-next-line nextjs/no-img-element */}
        <img
          src={photoSrc}
          alt=''
          width={300}
          height={300}
          style={{ borderRadius: 36 }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: colors.muted,
        }}
      >
        <div style={{ display: 'flex', gap: 12 }}>
          {socialMedias.map((social) => (
            <div
              key={social.url}
              style={{
                width: 68,
                height: 68,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid ${colors.border}`,
                borderRadius: 14,
              }}
            >
              <social.Icon size={36} color={colors.muted} />
            </div>
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 32,
          }}
        >
          <IconWorld size={34} color={colors.muted} />
          {new URL(site.url).hostname.replace('www.', '')}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Inter', data: interRegular, weight: 400 },
        { name: 'Inter', data: interBold, weight: 700 },
        { name: 'Geist Mono', data: geistMono, weight: 400 },
      ],
    }
  );
}
