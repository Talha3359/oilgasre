import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'OilGasRE - Energy Intelligence Platform';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to right, #2563eb, #10b981)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui',
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 'bold', color: 'white', marginBottom: 20 }}>
          OilGasRE
        </div>
        <div style={{ fontSize: 36, color: 'rgba(255, 255, 255, 0.9)' }}>
          Oil, Gas & Renewable Energy Intelligence
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
