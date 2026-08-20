/**
 * High-Resolution PNG, SVG & Color Palette Export Utility for King Shezy Global Nig Ltd
 */

export interface LogoExportConfig {
  variant: 'full' | 'white' | 'black' | 'emblem' | 'horizontal' | 'stacked';
  background: 'transparent' | 'white' | 'dark' | 'black';
  width: number;
  height: number;
  filename: string;
}

export const BRAND_COLORS = [
  {
    name: 'Corporate Royal Blue',
    role: 'Primary Corporate Shield & Foundation',
    hex: '#0B2545',
    rgb: '11, 37, 69',
    cmyk: '84%, 46%, 0%, 73%',
    pantone: 'PMS 281 C',
    textColor: '#FFFFFF',
  },
  {
    name: 'Prestige Sovereign Gold',
    role: 'Apex Pinnacle, Leadership & Seal',
    hex: '#D4AF37',
    rgb: '212, 175, 55',
    cmyk: '0%, 17%, 74%, 17%',
    pantone: 'PMS 7555 C',
    textColor: '#0B2545',
  },
  {
    name: 'Warm Executive Amber',
    role: 'Subtitles & Operational Accents',
    hex: '#B45309',
    rgb: '180, 83, 9',
    cmyk: '0%, 54%, 95%, 29%',
    pantone: 'PMS 1395 C',
    textColor: '#FFFFFF',
  },
  {
    name: 'Ruby Precision Red',
    role: 'Core Diamond, Energy & FMCG Accent',
    hex: '#B91C1C',
    rgb: '185, 28, 28',
    cmyk: '0%, 85%, 85%, 27%',
    pantone: 'PMS 186 C',
    textColor: '#FFFFFF',
  },
  {
    name: 'Charcoal Monolith',
    role: 'Monochrome Print, Dark Typography',
    hex: '#111827',
    rgb: '17, 24, 39',
    cmyk: '56%, 38%, 0%, 85%',
    pantone: 'PMS Black 6 C',
    textColor: '#FFFFFF',
  },
  {
    name: 'Pure Canvas White',
    role: 'Inverse Badges, Light Backgrounds',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    cmyk: '0%, 0%, 0%, 0%',
    pantone: 'Opaque White',
    textColor: '#0B2545',
    border: '#E2E8F0',
  },
];

export function getSvgString(variant: LogoExportConfig['variant'], background: LogoExportConfig['background']): string {
  const isWhite = variant === 'white' || background === 'dark';
  const isBlack = variant === 'black' || background === 'black';

  const primaryColor = isWhite ? '#FFFFFF' : isBlack ? '#111827' : '#0B2545';
  const goldColor = isWhite ? '#F59E0B' : isBlack ? '#374151' : '#D4AF37';
  const accentRed = isWhite ? '#FECACA' : isBlack ? '#4B5563' : '#B91C1C';
  const subtitleColor = isWhite ? '#FDE047' : isBlack ? '#4B5563' : '#B45309';

  let bgRect = '';
  if (background === 'white') {
    bgRect = '<rect width="100%" height="100%" fill="#FFFFFF"/>';
  } else if (background === 'dark') {
    bgRect = '<rect width="100%" height="100%" fill="#0B2545"/>';
  } else if (background === 'black') {
    bgRect = '<rect width="100%" height="100%" fill="#000000"/>';
  }

  const defs = `
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isWhite ? '#FFFBEB' : '#F59E0B'}" />
        <stop offset="50%" stop-color="${goldColor}" />
        <stop offset="100%" stop-color="${isWhite ? '#FDE047' : '#B45309'}" />
      </linearGradient>
    </defs>
  `;

  const emblemSvg = (cx: number, cy: number, scale: number = 1) => `
    <g transform="translate(${cx - 50 * scale}, ${cy - 50 * scale}) scale(${scale})">
      <!-- Shield Foundation -->
      <polygon points="50,4 88,24 88,68 50,96 12,68 12,24" fill="${isWhite ? 'rgba(255,255,255,0.1)' : primaryColor}" stroke="${goldColor}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Pinnacle Center Pillar -->
      <path d="M50,14 L62,34 L54,34 L54,64 L46,64 L46,34 L38,34 Z" fill="url(#goldGrad)"/>
      <!-- Left Wing -->
      <path d="M26,38 L38,44 L38,70 L26,62 Z" fill="${isWhite ? '#FFFFFF' : '#1E3A8A'}" stroke="${goldColor}" stroke-width="1.5"/>
      <!-- Right Wing -->
      <path d="M74,38 L62,44 L62,70 L74,62 Z" fill="${isWhite ? '#FFFFFF' : '#1E3A8A'}" stroke="${goldColor}" stroke-width="1.5"/>
      <!-- Core Precision Diamond -->
      <polygon points="50,68 58,76 50,84 42,76" fill="${accentRed}" stroke="${goldColor}" stroke-width="1"/>
      <!-- Apex Crown Circles -->
      <circle cx="50" cy="12" r="3.2" fill="${goldColor}"/>
      <circle cx="34" cy="22" r="2.2" fill="${goldColor}"/>
      <circle cx="66" cy="22" r="2.2" fill="${goldColor}"/>
    </g>
  `;

  if (variant === 'emblem') {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="1000" height="1000">
        ${defs}
        ${bgRect}
        ${emblemSvg(250, 250, 4.2)}
      </svg>
    `;
  }

  if (variant === 'stacked') {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="1200" height="1200">
        ${defs}
        ${bgRect}
        ${emblemSvg(300, 210, 2.8)}
        <text x="300" y="410" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="46" text-anchor="middle" fill="${primaryColor}" letter-spacing="2">KING SHEZY</text>
        <text x="300" y="460" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="19" text-anchor="middle" fill="${subtitleColor}" letter-spacing="6">GLOBAL NIG LTD</text>
      </svg>
    `;
  }

  if (variant === 'horizontal') {
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 200" width="1400" height="400">
        ${defs}
        ${bgRect}
        ${emblemSvg(100, 100, 1.3)}
        <text x="185" y="118" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="52" fill="${primaryColor}" letter-spacing="2">KING SHEZY</text>
      </svg>
    `;
  }

  // Default 'full', 'white', 'black' (Primary Horizontal with Subtitle)
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="1800" height="520">
      ${defs}
      ${bgRect}
      ${emblemSvg(130, 130, 1.8)}
      <text x="245" y="132" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="64" fill="${primaryColor}" letter-spacing="1">KING SHEZY</text>
      <text x="248" y="176" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="22" fill="${subtitleColor}" letter-spacing="7">GLOBAL NIG LTD</text>
    </svg>
  `;
}

/**
 * Converts SVG to High-Resolution PNG and triggers browser download
 */
export async function downloadLogoAsPng(
  variant: LogoExportConfig['variant'],
  background: LogoExportConfig['background'],
  scaleMultiplier: number = 2
): Promise<void> {
  const svgMarkup = getSvgString(variant, background);
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.crossOrigin = 'anonymous';

  return new Promise((resolve, reject) => {
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scaleMultiplier;
        canvas.height = img.height * scaleMultiplier;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas 2D context not supported');
        }

        // High quality smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        // Draw image scaled
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Convert to PNG blob & download
        canvas.toBlob((pngBlob) => {
          if (!pngBlob) {
            reject(new Error('Failed to generate PNG blob'));
            return;
          }

          const pngUrl = URL.createObjectURL(pngBlob);
          const link = document.createElement('a');
          const bgSuffix = background === 'transparent' ? 'transparent' : `${background}-bg`;
          link.download = `kingshezy-logo-${variant}-${bgSuffix}-2000px.png`;
          link.href = pngUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          // Clean up URLs
          setTimeout(() => {
            URL.revokeObjectURL(pngUrl);
            URL.revokeObjectURL(url);
          }, 1000);

          resolve();
        }, 'image/png');
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => {
      reject(new Error('Failed to load SVG into image element'));
    };

    img.src = url;
  });
}

/**
 * Downloads SVG source directly
 */
export function downloadLogoAsSvg(
  variant: LogoExportConfig['variant'],
  background: LogoExportConfig['background']
): void {
  const svgMarkup = getSvgString(variant, background);
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const bgSuffix = background === 'transparent' ? 'transparent' : `${background}-bg`;
  link.download = `kingshezy-logo-${variant}-${bgSuffix}.svg`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Converts any raster or AI master render into a pure high-resolution PNG (with transparent background cutout option)
 */
export async function downloadImageAsPng(
  imageSrc: string,
  filename: string,
  options: {
    transparent?: boolean;
    scale?: number;
    backgroundColor?: string;
  } = {}
): Promise<void> {
  const { transparent = false, scale = 2, backgroundColor } = options;

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const srcW = img.naturalWidth || img.width || 1024;
        const srcH = img.naturalHeight || img.height || 1024;
        canvas.width = Math.min(srcW * scale, 3000);
        canvas.height = Math.min(srcH * scale, 3000);

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          throw new Error('Canvas 2D context not supported');
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        if (backgroundColor && !transparent) {
          ctx.fillStyle = backgroundColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        if (transparent) {
          // Process white/near-white backdrop pixels into true alpha 0 transparency
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // If the pixel is pure/near white (background of rendered logo)
            if (r > 240 && g > 240 && b > 240) {
              data[i + 3] = 0; // Completely transparent
            } else if (r > 215 && g > 215 && b > 215) {
              // Smooth feathering edge
              const avg = (r + g + b) / 3;
              const alphaRatio = (255 - avg) / 40;
              data[i + 3] = Math.min(255, Math.max(0, Math.floor(alphaRatio * 255)));
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }

        canvas.toBlob((pngBlob) => {
          if (!pngBlob) {
            reject(new Error('Failed to generate PNG blob'));
            return;
          }

          const pngUrl = URL.createObjectURL(pngBlob);
          const link = document.createElement('a');
          const cleanName = filename.endsWith('.png') ? filename : `${filename}.png`;
          link.download = cleanName;
          link.href = pngUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setTimeout(() => {
            URL.revokeObjectURL(pngUrl);
          }, 1000);

          resolve();
        }, 'image/png');
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => {
      reject(new Error('Failed to load master image for PNG conversion'));
    };

    img.src = imageSrc;
  });
}

/**
 * Generates and downloads a High-Resolution (2400x1400px) Official Brand Color Palette Specification Sheet in PNG
 */
export async function downloadBrandColorPaletteImage(): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 2400;
  canvas.height = 1400;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#0B1528';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Decorative border
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 6;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

  // Inner subtle background
  ctx.fillStyle = '#0F1E38';
  ctx.fillRect(60, 60, canvas.width - 120, canvas.height - 120);

  // Header Title
  ctx.fillStyle = '#D4AF37';
  ctx.font = 'bold 36px system-ui, sans-serif';
  ctx.fillText('OFFICIAL CORPORATE BRAND IDENTITY SPECIFICATION', 100, 130);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 64px system-ui, sans-serif';
  ctx.fillText('KING SHEZY GLOBAL NIG LTD', 100, 205);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 24px system-ui, sans-serif';
  ctx.fillText('Primary Brand Color Palette & Hexadecimal Standards • Registered Kaduna 2020', 100, 248);

  // Swatches Grid: 3 columns x 2 rows
  const startX = 100;
  const startY = 300;
  const cardWidth = 690;
  const cardHeight = 440;
  const gapX = 65;
  const gapY = 40;

  BRAND_COLORS.forEach((color, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = startX + col * (cardWidth + gapX);
    const y = startY + row * (cardHeight + gapY);

    // Swatch container
    ctx.fillStyle = '#172A45';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardWidth, cardHeight, 20);
    ctx.fill();
    ctx.stroke();

    // Color Box top
    ctx.fillStyle = color.hex;
    ctx.beginPath();
    ctx.roundRect(x, y, cardWidth, 230, [20, 20, 0, 0]);
    ctx.fill();

    if (color.border) {
      ctx.strokeStyle = color.border;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x, y, cardWidth, 230, [20, 20, 0, 0]);
      ctx.stroke();
    }

    // Color Name inside Swatch or below
    ctx.fillStyle = color.textColor;
    ctx.font = 'bold 32px system-ui, sans-serif';
    ctx.fillText(color.hex, x + 30, y + 195);

    // Color Details below
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.fillText(color.name, x + 30, y + 280);

    ctx.fillStyle = '#F59E0B';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillText(color.role, x + 30, y + 315);

    // Technical Color values
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 19px monospace';
    ctx.fillText(`RGB:   ${color.rgb}`, x + 30, y + 360);
    ctx.fillText(`CMYK:  ${color.cmyk}`, x + 30, y + 390);
    ctx.fillText(`PMS:   ${color.pantone}`, x + 360, y + 360);
  });

  // Footer text
  ctx.fillStyle = '#64748B';
  ctx.font = '500 20px system-ui, sans-serif';
  ctx.fillText('King Shezy Global Nig Ltd Corporate Brand Guidelines • Protected Intellectual Property', 100, 1310);
  ctx.fillText('Document Version 2.0 (High Resolution 300 DPI Export)', 1720, 1310);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return resolve();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = 'kingshezy-official-brand-colors-spec-sheet-2400px.png';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve();
    }, 'image/png');
  });
}

/**
 * Generates and downloads a High-Resolution (2400x1500px) Official Brand Typography Spec Sheet PNG
 */
export async function downloadBrandTypographySpecSheet(): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 2400;
  canvas.height = 1500;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#0B1528';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Border
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 6;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

  // Inner container
  ctx.fillStyle = '#0F1E38';
  ctx.fillRect(60, 60, canvas.width - 120, canvas.height - 120);

  // Header Title
  ctx.fillStyle = '#D4AF37';
  ctx.font = 'bold 36px system-ui, sans-serif';
  ctx.fillText('OFFICIAL CORPORATE BRAND IDENTITY SPECIFICATION', 100, 130);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 64px system-ui, sans-serif';
  ctx.fillText('KING SHEZY GLOBAL NIG LTD — TYPOGRAPHY SYSTEM', 100, 205);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 24px system-ui, sans-serif';
  ctx.fillText('Official Type Hierarchy, Font Pairings, Scale Ratios & Readability Standards', 100, 248);

  // Card 1: Primary Heading Typeface
  ctx.fillStyle = '#172A45';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(100, 300, 1070, 520, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#D4AF37';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('PRIMARY DISPLAY & HEADING TYPEFACE', 130, 350);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 52px system-ui, sans-serif';
  ctx.fillText('Plus Jakarta Sans', 130, 420);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 22px system-ui, sans-serif';
  ctx.fillText('Geometric Neo-Grotesque with authoritative character & clean terminals', 130, 460);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText('Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt', 130, 520);
  ctx.fillText('0 1 2 3 4 5 6 7 8 9 & # @ $ % ( ) [ ] + = ! ?', 130, 565);

  ctx.fillStyle = '#64748B';
  ctx.fillRect(130, 600, 1010, 2);

  ctx.fillStyle = '#F59E0B';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText('USAGE GUIDELINES:', 130, 640);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 19px system-ui, sans-serif';
  ctx.fillText('• Weights: ExtraBold (800) for Brand Names & Hero, Bold (700) for Section Titles', 130, 680);
  ctx.fillText('• Tracking: Tight letter-spacing (-0.025em to -0.03em) for high-impact headlines', 130, 715);
  ctx.fillText('• Line Height: 1.15 - 1.25 for crisp titles without excessive vertical sprawl', 130, 750);
  ctx.fillText('• Google Fonts: https://fonts.google.com/specimen/Plus+Jakarta+Sans', 130, 785);

  // Card 2: Secondary Body Typeface
  ctx.fillStyle = '#172A45';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(1230, 300, 1070, 520, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('SECONDARY BODY & UI SYSTEM TYPEFACE', 1260, 350);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 52px system-ui, sans-serif';
  ctx.fillText('Inter UI', 1260, 420);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 22px system-ui, sans-serif';
  ctx.fillText('Tall x-height, neutral legibility engineered for mobile & desktop interfaces', 1260, 460);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 32px system-ui, sans-serif';
  ctx.fillText('Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt', 1260, 520);
  ctx.fillText('0 1 2 3 4 5 6 7 8 9 & # @ $ % ( ) [ ] + = ! ?', 1260, 565);

  ctx.fillStyle = '#64748B';
  ctx.fillRect(1260, 600, 1010, 2);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText('USAGE GUIDELINES:', 1260, 640);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 19px system-ui, sans-serif';
  ctx.fillText('• Weights: Regular (400) for body paragraphs, Medium (500) for metadata & labels', 1260, 680);
  ctx.fillText('• SemiBold (600) for table headers, button text, and compact navigation pills', 1260, 715);
  ctx.fillText('• Line Height: 1.5 - 1.65 (minimum 16px font size on mobile screens)', 1260, 750);
  ctx.fillText('• Google Fonts: https://fonts.google.com/specimen/Inter', 1260, 785);

  // Card 3: Type Scale & Proportional Ratios (Bottom Full Width)
  ctx.fillStyle = '#172A45';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(100, 860, 2200, 470, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F59E0B';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText('STANDARDIZED MATHEMATICAL TYPE SCALE (Major Second / Step Ratio 1.25+)', 140, 915);

  const scales = [
    { level: 'Hero Display', size: '56px - 64px', weight: 'ExtraBold (800)', sample: 'Building Businesses. Delivering Value.' },
    { level: 'Heading 1', size: '36px - 44px', weight: 'Bold (700)', sample: 'Four Specialized Commercial Pillars' },
    { level: 'Heading 2', size: '28px - 32px', weight: 'Bold (700)', sample: 'Corporate Mission & Institutional Vision' },
    { level: 'Heading 3 / Subhead', size: '20px - 24px', weight: 'SemiBold (600)', sample: 'Registered in Kaduna State, Nigeria (2020)' },
    { level: 'Body Regular', size: '15px - 17px', weight: 'Regular (400)', sample: 'King Shezy Global operates with unified governance and reliability.' },
    { level: 'Pills & Badges', size: '11px - 13px', weight: 'SemiBold (600)', sample: 'EST. 2020 • NIGERIA • CAC VERIFIED' },
  ];

  scales.forEach((item, idx) => {
    const yPos = 970 + idx * 56;
    ctx.fillStyle = '#D4AF37';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(item.level.padEnd(20, ' '), 140, yPos);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 18px monospace';
    ctx.fillText(`${item.size} | ${item.weight}`, 460, yPos);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = idx === 0 ? 'bold 24px system-ui' : idx <= 2 ? 'bold 20px system-ui' : '18px system-ui';
    ctx.fillText(`“${item.sample}”`, 920, yPos);
  });

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '500 20px system-ui, sans-serif';
  ctx.fillText('King Shezy Global Nig Ltd Typography Guidelines • Document Version 2.0 (High Resolution Export)', 100, 1400);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return resolve();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = 'kingshezy-official-typography-spec-sheet-2400px.png';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve();
    }, 'image/png');
  });
}

/**
 * Generates and downloads the Official Topographic Contour Vector (SVG)
 */
export function downloadTopographicPatternSvg(): void {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#07192F"/>
      <stop offset="50%" stop-color="#0B2545"/>
      <stop offset="100%" stop-color="#051224"/>
    </linearGradient>
    <linearGradient id="goldContour" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.6"/>
      <stop offset="50%" stop-color="#D4AF37" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.5"/>
    </linearGradient>
  </defs>

  <rect width="100%" height="100%" fill="url(#bgGrad)"/>

  <!-- Topographic Elevation Contours representing Growth & Northern Nigerian Kaduna Geographics -->
  <g fill="none" stroke="url(#goldContour)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
    <path d="M-100,200 C300,100 500,400 900,250 C1300,100 1500,350 1800,200"/>
    <path d="M-100,260 C320,160 520,440 920,300 C1320,160 1520,390 1800,260"/>
    <path d="M-100,320 C340,220 540,480 940,350 C1340,220 1540,430 1800,320"/>
    <path d="M-100,380 C360,280 560,520 960,400 C1360,280 1560,470 1800,380"/>
    <path d="M-100,440 C380,340 580,560 980,450 C1380,340 1580,510 1800,440"/>
    
    <!-- Central Ridge Contours (Apex Peak) -->
    <path d="M200,900 C400,650 700,600 850,750 C1000,900 1300,800 1600,950"/>
    <path d="M250,920 C450,700 720,660 870,790 C1020,920 1320,840 1600,980"/>
    <path d="M300,940 C500,750 740,720 890,830 C1040,940 1340,880 1600,1000"/>
    
    <!-- Concentric Elevation Rings -->
    <ellipse cx="650" cy="380" rx="350" ry="180" stroke-dasharray="6,4" opacity="0.4"/>
    <ellipse cx="650" cy="380" rx="270" ry="135" opacity="0.6"/>
    <ellipse cx="650" cy="380" rx="190" ry="90" opacity="0.8"/>
    <ellipse cx="650" cy="380" rx="110" ry="50" opacity="0.95"/>
    <ellipse cx="650" cy="380" rx="40" ry="18" fill="#D4AF37" fill-opacity="0.3"/>

    <ellipse cx="1250" cy="620" rx="280" ry="140" opacity="0.5"/>
    <ellipse cx="1250" cy="620" rx="200" ry="95" opacity="0.7"/>
    <ellipse cx="1250" cy="620" rx="120" ry="55" opacity="0.9"/>
    <ellipse cx="1250" cy="620" rx="45" ry="20" fill="#D4AF37" fill-opacity="0.3"/>
  </g>

  <!-- Title & Metadata -->
  <text x="80" y="90" fill="#D4AF37" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" letter-spacing="3">KING SHEZY GLOBAL NIG LTD</text>
  <text x="80" y="120" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="28" font-weight="bold">Official Corporate Topographic Contours</text>
  <text x="80" y="145" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="14">Geographical Elevation Texture & Vector Isoline Background System</text>
</svg>`;

  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = 'kingshezy-official-topography-vector.svg';
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Downloads official typography CSS setup
 */
export function downloadTypographyGuideCss(): void {
  const cssContent = `/**
 * KING SHEZY GLOBAL NIG LTD
 * Official Brand Typography CSS Specification
 * Registered: Kaduna State, Nigeria (2020)
 */

/* 1. Google Fonts Web Import */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

:root {
  /* Font Family Definitions */
  --font-heading: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Font Weight Tokens */
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
  --weight-extrabold: 800;

  /* Line Height Ratios */
  --leading-tight: 1.15;
  --leading-snug: 1.35;
  --leading-normal: 1.6;
}

/* Typography Utility Classes */
.font-brand-heading {
  font-family: var(--font-heading);
  letter-spacing: -0.025em;
  font-weight: var(--weight-bold);
}

.font-brand-body {
  font-family: var(--font-body);
  line-height: var(--leading-normal);
  font-weight: var(--weight-regular);
}

.font-brand-mono {
  font-family: var(--font-mono);
}
`;

  const blob = new Blob([cssContent], { type: 'text/css;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = 'kingshezy-typography-guide.css';
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Downloads official brand colors as CSS variables
 */
export function downloadBrandColorsAsCss(): void {
  const cssContent = `/**
 * KING SHEZY GLOBAL NIG LTD
 * Official Brand Color Palette & CSS Variables
 * Registered: Kaduna State, Nigeria (2020)
 */

:root {
  /* Corporate Primary Foundation */
  --ks-blue-royal: #0B2545;       /* RGB: 11, 37, 69 | CMYK: 84, 46, 0, 73 */
  --ks-blue-midnight: #07192F;    /* Dark Header & Stage Contrast */
  --ks-blue-deep: #1E3A8A;        /* Secondary Wing Tone */

  /* Sovereign Leadership Gold */
  --ks-gold-primary: #D4AF37;     /* RGB: 212, 175, 55 | CMYK: 0, 17, 74, 17 */
  --ks-gold-warm: #F59E0B;        /* Highlight & Apex Light */
  --ks-gold-amber: #B45309;       /* Subtitles & Badges */

  /* Energy & Precision */
  --ks-ruby-red: #B91C1C;         /* RGB: 185, 28, 28 | CMYK: 0, 85, 85, 27 */

  /* Neutral & Print */
  --ks-black-charcoal: #111827;   /* Monochrome Legal & Print */
  --ks-white-pure: #FFFFFF;       /* Light Canvas */
}

/* Helper Utilities */
.bg-kingshezy-blue { background-color: var(--ks-blue-royal); }
.text-kingshezy-blue { color: var(--ks-blue-royal); }
.bg-kingshezy-gold { background-color: var(--ks-gold-primary); }
.text-kingshezy-gold { color: var(--ks-gold-primary); }
.bg-kingshezy-amber { background-color: var(--ks-gold-amber); }
.text-kingshezy-amber { color: var(--ks-gold-amber); }
.bg-kingshezy-red { background-color: var(--ks-ruby-red); }
`;

  const blob = new Blob([cssContent], { type: 'text/css;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = 'kingshezy-brand-palette.css';
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Downloads official brand colors as JSON format
 */
export function downloadBrandColorsAsJson(): void {
  const jsonContent = JSON.stringify(
    {
      company: 'KING SHEZY GLOBAL NIG LTD',
      registered: 'Kaduna, Nigeria (2020)',
      paletteName: 'Official Sovereign Corporate Palette',
      colors: BRAND_COLORS,
      typography: {
        headingFont: 'Plus Jakarta Sans',
        bodyFont: 'Inter',
      },
    },
    null,
    2
  );

  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = 'kingshezy-brand-colors.json';
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


