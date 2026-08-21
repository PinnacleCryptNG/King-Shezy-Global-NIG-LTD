import React, { useState } from 'react';
import { Logo, LogoEmblem } from './Logo';
import { logoAsset } from '../data/companyData';
import { X, Download, Copy, Check, Sparkles, Shield, Palette, Layers, FileImage, Loader2, FileCode2, FileJson, Image as ImageIcon } from 'lucide-react';
import {
  downloadLogoAsPng,
  downloadLogoAsSvg,
  downloadImageAsPng,
  downloadBrandColorPaletteImage,
  downloadBrandColorsAsCss,
  downloadBrandColorsAsJson,
  downloadBrandTypographySpecSheet,
  downloadTopographicPatternSvg,
  downloadTypographyGuideCss,
  BRAND_COLORS,
  LogoExportConfig,
} from '../utils/logoExporter';

interface BrandIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandIdentityModal: React.FC<BrandIdentityModalProps> = ({ isOpen, onClose }) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [bulkDownloading, setBulkDownloading] = useState<boolean>(false);
  const [downloadingColors, setDownloadingColors] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const handleDownloadSingle = async (
    variant: LogoExportConfig['variant'],
    background: LogoExportConfig['background'],
    label: string
  ) => {
    setDownloading(label);
    try {
      await downloadLogoAsPng(variant, background, 2);
    } catch (e) {
      console.error('Error downloading PNG:', e);
    } finally {
      setTimeout(() => setDownloading(null), 500);
    }
  };

  const handleDownloadMasterPng = async (transparent: boolean) => {
    const label = transparent ? 'master-trans' : 'master-solid';
    setDownloading(label);
    try {
      await downloadImageAsPng(
        logoAsset,
        transparent ? 'kingshezy-master-mark-transparent-2048px.png' : 'kingshezy-master-mark-highres-2048px.png',
        { transparent, scale: 2 }
      );
    } catch (err) {
      console.error('Master PNG export error:', err);
    } finally {
      setTimeout(() => setDownloading(null), 500);
    }
  };

  const handleDownloadColorGuidePng = async () => {
    setDownloadingColors(true);
    try {
      await downloadBrandColorPaletteImage();
    } catch (err) {
      console.error('Brand color guide export error:', err);
    } finally {
      setDownloadingColors(false);
    }
  };

  const handleDownloadAllPngs = async () => {
    setBulkDownloading(true);
    const variations: Array<{ variant: LogoExportConfig['variant']; bg: LogoExportConfig['background'] }> = [
      { variant: 'full', bg: 'transparent' },
      { variant: 'full', bg: 'white' },
      { variant: 'white', bg: 'dark' },
      { variant: 'white', bg: 'transparent' },
      { variant: 'black', bg: 'transparent' },
      { variant: 'black', bg: 'white' },
      { variant: 'emblem', bg: 'transparent' },
      { variant: 'emblem', bg: 'white' },
      { variant: 'horizontal', bg: 'transparent' },
      { variant: 'stacked', bg: 'transparent' },
      { variant: 'stacked', bg: 'white' },
    ];

    for (let i = 0; i < variations.length; i++) {
      const item = variations[i];
      try {
        await downloadLogoAsPng(item.variant, item.bg, 2);
        // Small delay to prevent browser download throttling
        await new Promise((r) => setTimeout(r, 350));
      } catch (err) {
        console.error('Download item error:', err);
      }
    }

    // Also download Master Mark as Transparent PNG
    try {
      await downloadImageAsPng(
        logoAsset,
        'kingshezy-master-mark-transparent-2048px.png',
        { transparent: true, scale: 2 }
      );
      await new Promise((r) => setTimeout(r, 350));
    } catch (err) {
      console.error('Master PNG bulk item error:', err);
    }

    // Also download Official Brand Colors Guideline Sheet PNG
    try {
      await downloadBrandColorPaletteImage();
    } catch (err) {
      console.error('Color guide bulk item error:', err);
    }

    setBulkDownloading(false);
  };


  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl relative">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-5 border-b border-slate-200 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0A2540]/10 text-[#0A2540]">
              <Sparkles className="w-5 h-5 text-[#E8A317]" />
            </div>
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                King Shezy Corporate Brand Identity Kit & PNG Exporter
              </h3>
              <p className="text-xs text-slate-500">
                Official Logo Variations & High-Resolution PNG Downloads (Section 12 & 13)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-10">
          
          {/* Quick Bulk Download Callout */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0A2540] to-[#1B2A4A] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-[#1B2A4A]">
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <FileImage className="w-5 h-5 text-[#E8A317]" />
                <span className="font-heading font-bold text-sm sm:text-base">Download All Logo Variations in PNG</span>
              </div>
              <p className="text-xs text-blue-100/80">
                Get the entire high-res (2000px) PNG asset pack in transparent & solid formats.
              </p>
            </div>

            <button
              onClick={handleDownloadAllPngs}
              disabled={bulkDownloading}
              className="px-5 py-2.5 rounded-xl bg-[#E8A317] hover:bg-[#F5A623] text-[#0A2540] font-extrabold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              {bulkDownloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Downloading Pack...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Complete PNG Pack</span>
                </>
              )}
            </button>
          </div>

          {/* Section 1: All 6 Logo Variations with Direct PNG Buttons */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0B2545]" />
                <span>6 Master Logo Variations</span>
              </h4>
              <span className="text-xs text-slate-500 font-medium">Click buttons to export 2000px PNGs</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* 1. Full-Color Logo */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between items-center text-center space-y-4 hover:border-slate-300 transition-all">
                <div className="w-full flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">1. Full-Color Logo</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold">Primary</span>
                </div>
                <div className="py-2">
                  <Logo variant="full" size="md" />
                </div>
                <p className="text-[11px] text-slate-500">Primary for light backgrounds & official letterheads</p>
                <div className="w-full pt-2 flex flex-col gap-1.5 border-t border-slate-200">
                  <button
                    onClick={() => handleDownloadSingle('full', 'transparent', 'full-trans')}
                    disabled={downloading === 'full-trans'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    <span>Download PNG (Transparent)</span>
                  </button>
                  <button
                    onClick={() => handleDownloadSingle('full', 'white', 'full-white')}
                    disabled={downloading === 'full-white'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Download PNG (White BG)</span>
                  </button>
                </div>
              </div>

              {/* 2. White on Dark Logo */}
              <div className="p-5 rounded-2xl bg-[#0B2545] border border-blue-900 flex flex-col justify-between items-center text-center space-y-4 shadow-sm">
                <div className="w-full flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-300 uppercase">2. White Logo (Dark BG)</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-900 text-amber-300 font-bold">Inverse</span>
                </div>
                <div className="py-2">
                  <Logo variant="white" size="md" />
                </div>
                <p className="text-[11px] text-slate-300">For dark headers, event banners & night stages</p>
                <div className="w-full pt-2 flex flex-col gap-1.5 border-t border-blue-900">
                  <button
                    onClick={() => handleDownloadSingle('white', 'transparent', 'white-trans')}
                    disabled={downloading === 'white-trans'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-300" />
                    <span>Download PNG (Transparent)</span>
                  </button>
                  <button
                    onClick={() => handleDownloadSingle('white', 'dark', 'white-dark')}
                    disabled={downloading === 'white-dark'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-400" />
                    <span>Download PNG (Royal Blue BG)</span>
                  </button>
                </div>
              </div>

              {/* 3. Black Monochrome Logo */}
              <div className="p-5 rounded-2xl bg-white border border-slate-300 flex flex-col justify-between items-center text-center space-y-4 shadow-sm">
                <div className="w-full flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-700 uppercase">3. Monochrome Black</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold">1-Color</span>
                </div>
                <div className="py-2">
                  <Logo variant="black" size="md" />
                </div>
                <p className="text-[11px] text-slate-500">For single-color print, receipts & monochrome stamping</p>
                <div className="w-full pt-2 flex flex-col gap-1.5 border-t border-slate-200">
                  <button
                    onClick={() => handleDownloadSingle('black', 'transparent', 'black-trans')}
                    disabled={downloading === 'black-trans'}
                    className="w-full py-1.5 px-3 rounded-lg bg-slate-50 border border-slate-300 text-[11px] font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-700" />
                    <span>Download PNG (Transparent)</span>
                  </button>
                  <button
                    onClick={() => handleDownloadSingle('black', 'white', 'black-white')}
                    disabled={downloading === 'black-white'}
                    className="w-full py-1.5 px-3 rounded-lg bg-slate-50 border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Download PNG (White BG)</span>
                  </button>
                </div>
              </div>

              {/* 4. Standalone Emblem */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between items-center text-center space-y-4 hover:border-slate-300 transition-all">
                <div className="w-full flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">4. Standalone Emblem</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold">Favicon/App</span>
                </div>
                <div className="py-2">
                  <LogoEmblem size={56} variant="color" />
                </div>
                <p className="text-[11px] text-slate-500">Social avatars, app icons & garment embroidery</p>
                <div className="w-full pt-2 flex flex-col gap-1.5 border-t border-slate-200">
                  <button
                    onClick={() => handleDownloadSingle('emblem', 'transparent', 'emblem-trans')}
                    disabled={downloading === 'emblem-trans'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    <span>Download Emblem PNG</span>
                  </button>
                  <button
                    onClick={() => downloadLogoAsSvg('emblem', 'transparent')}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-600" />
                    <span>Download Emblem SVG</span>
                  </button>
                </div>
              </div>

              {/* 5. Horizontal Wordmark */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between items-center text-center space-y-4 hover:border-slate-300 transition-all">
                <div className="w-full flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">5. Horizontal Wordmark</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold">Header</span>
                </div>
                <div className="py-3">
                  <Logo variant="horizontal" size="sm" showSubtitle={false} />
                </div>
                <p className="text-[11px] text-slate-500">For compact navigation ribbons & narrow header strips</p>
                <div className="w-full pt-2 flex flex-col gap-1.5 border-t border-slate-200">
                  <button
                    onClick={() => handleDownloadSingle('horizontal', 'transparent', 'horizontal-trans')}
                    disabled={downloading === 'horizontal-trans'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    <span>Download PNG (Transparent)</span>
                  </button>
                  <button
                    onClick={() => downloadLogoAsSvg('horizontal', 'transparent')}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-600" />
                    <span>Download SVG Vector</span>
                  </button>
                </div>
              </div>

              {/* 6. Stacked Corporate Logo */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between items-center text-center space-y-4 hover:border-slate-300 transition-all">
                <div className="w-full flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">6. Stacked Corporate Logo</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">Packaging</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 py-1">
                  <LogoEmblem size={44} variant="color" />
                  <span className="font-heading font-extrabold text-base text-[#0B2545] tracking-tight">KING SHEZY</span>
                  <span className="text-[9px] font-bold tracking-[0.25em] text-[#B45309]">GLOBAL NIG LTD</span>
                </div>
                <p className="text-[11px] text-slate-500">Snack packaging centers & circular corporate badges</p>
                <div className="w-full pt-2 flex flex-col gap-1.5 border-t border-slate-200">
                  <button
                    onClick={() => handleDownloadSingle('stacked', 'transparent', 'stacked-trans')}
                    disabled={downloading === 'stacked-trans'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-700" />
                    <span>Download PNG (Transparent)</span>
                  </button>
                  <button
                    onClick={() => handleDownloadSingle('stacked', 'white', 'stacked-white')}
                    disabled={downloading === 'stacked-white'}
                    className="w-full py-1.5 px-3 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Download PNG (White BG)</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Section 2: AI Brand Emblem Render Showcase & Download */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-sm font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>High-Resolution Master Brand Mark (PNG Formats)</span>
              </h4>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold">
                100% Lossless PNG
              </span>
            </div>

            <div className="grid sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-4 flex flex-col items-center gap-3">
                <div className="w-40 h-40 rounded-2xl overflow-hidden bg-white p-2 shadow-lg border border-amber-400/40 relative group">
                  <img
                    src={logoAsset}
                    alt="King Shezy Master Brand Mark"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-slate-900/80 text-[9px] font-bold text-amber-300">
                    PNG
                  </div>
                </div>
                <div className="w-full flex flex-col gap-2">
                  <button
                    onClick={() => handleDownloadMasterPng(true)}
                    disabled={downloading === 'master-trans'}
                    className="w-full py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow transition-all disabled:opacity-50"
                  >
                    {downloading === 'master-trans' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Download className="w-3.5 h-3.5 text-slate-950" />
                    )}
                    <span>Download Transparent PNG</span>
                  </button>
                  <button
                    onClick={() => handleDownloadMasterPng(false)}
                    disabled={downloading === 'master-solid'}
                    className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow transition-all disabled:opacity-50"
                  >
                    {downloading === 'master-solid' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Download className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    <span>Download Solid High-Res PNG</span>
                  </button>
                </div>
              </div>
              <div className="sm:col-span-8 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <p className="font-semibold text-white text-sm">
                  Intelligent Abstract Corporate Apex & Multi-Sector Shield
                </p>
                <p>
                  Communicates a diversified business ecosystem under one strong identity. The geometric apex represents leadership and upward growth, with interconnected wings symbolizing FMCG snacks, entertainment, agro solutions, and garment care.
                </p>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 space-y-1">
                  <p className="text-[11px] text-amber-300 font-semibold">PNG Export Specifications:</p>
                  <ul className="text-[11px] text-slate-300 list-disc list-inside space-y-0.5">
                    <li><strong>Transparent Cutout PNG:</strong> Alpha-channel background for overlays, web placement, and apparel printing.</li>
                    <li><strong>High-Res Solid PNG:</strong> 2048×2048px clean studio canvas for billboards and high-DPI packaging.</li>
                  </ul>
                </div>
                <div className="pt-1 text-[11px] text-amber-300 font-mono">
                  KING SHEZY GLOBAL NIG LTD &bull; Registered Kaduna 2020 &bull; RC Verified
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Official Color Palette & Color Downloads */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-slate-200">
              <div>
                <h4 className="font-heading text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[#0B2545]" />
                  <span>Official Brand Color Palette Specifications</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Standardized HEX, RGB, CMYK & Pantone approximations for print, digital, and packaging.
                </p>
              </div>

              {/* Color Palette Download Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleDownloadColorGuidePng}
                  disabled={downloadingColors}
                  className="py-1.5 px-3 rounded-lg bg-[#0B2545] hover:bg-[#07192F] text-amber-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm transition-all disabled:opacity-50"
                  title="Download High-Res 2400px Brand Color Specification Sheet PNG"
                >
                  {downloadingColors ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <ImageIcon className="w-3.5 h-3.5" />
                  )}
                  <span>Download Color Spec (PNG)</span>
                </button>

                <button
                  onClick={downloadBrandColorsAsCss}
                  className="py-1.5 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                  title="Download CSS Variables Palette file"
                >
                  <FileCode2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>CSS Variables</span>
                </button>

                <button
                  onClick={downloadBrandColorsAsJson}
                  className="py-1.5 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                  title="Download Brand Colors JSON"
                >
                  <FileJson className="w-3.5 h-3.5 text-amber-600" />
                  <span>JSON</span>
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BRAND_COLORS.map((c) => (
                <div
                  key={c.hex}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3 shadow-xs"
                >
                  <div
                    className="h-16 rounded-lg w-full shadow-inner border border-black/10 flex items-end justify-between p-2.5 relative"
                    style={{ backgroundColor: c.hex }}
                  >
                    <span
                      className="text-[11px] font-mono font-bold px-2 py-0.5 rounded backdrop-blur-md"
                      style={{
                        backgroundColor: c.textColor === '#FFFFFF' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.7)',
                        color: c.textColor,
                      }}
                    >
                      {c.hex}
                    </span>
                    <span
                      className="text-[10px] font-sans font-semibold px-2 py-0.5 rounded backdrop-blur-md"
                      style={{
                        backgroundColor: c.textColor === '#FFFFFF' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.7)',
                        color: c.textColor,
                      }}
                    >
                      {c.pantone}
                    </span>
                  </div>

                  <div>
                    <div className="font-bold text-xs text-slate-900">{c.name}</div>
                    <div className="text-[11px] text-[#B45309] font-medium mt-0.5">{c.role}</div>
                    
                    <div className="mt-2 pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-600">
                      <div><span className="text-slate-400">RGB:</span> {c.rgb}</div>
                      <div><span className="text-slate-400">CMYK:</span> {c.cmyk}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyHex(c.hex)}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-white border border-slate-300 text-xs font-mono font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <span>Copy {c.hex}</span>
                    {copiedColor === c.hex ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-sans text-[11px]">
                        <Check className="w-3.5 h-3.5" /> Copied
                      </span>
                    ) : (
                      <Copy className="w-3 h-3 text-slate-400" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Typography & Topography System */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-heading text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Official Typography & Topography Assets
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Standardized corporate fonts, mathematical scales, and geographic contour vectors.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={downloadBrandTypographySpecSheet}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 font-bold text-xs shadow-2xs transition-all cursor-pointer"
                  title="Download High-Res 2400x1500px Typography Chart PNG"
                >
                  <FileImage className="w-3.5 h-3.5 text-amber-700" />
                  <span>Typography Spec Sheet (PNG)</span>
                </button>

                <button
                  onClick={downloadTopographicPatternSvg}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-300 text-[#0B2545] font-bold text-xs shadow-2xs transition-all cursor-pointer"
                  title="Download Official Topography Terrain Contour Vector SVG"
                >
                  <Download className="w-3.5 h-3.5 text-[#0B2545]" />
                  <span>Topography Vector (SVG)</span>
                </button>

                <button
                  onClick={downloadTypographyGuideCss}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs shadow-2xs transition-all cursor-pointer"
                  title="Download CSS Webfont Rules & Variables"
                >
                  <FileCode2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Type CSS</span>
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-xs text-slate-700">
              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0B2545] font-heading text-lg">
                    Plus Jakarta Sans
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                    Primary Headings
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Display & Hero Headings: Modern geometric sans with authoritative weight terminals, tight tracking (-0.025em), and crisp scale ratios.
                </p>
                <div className="pt-2 border-t border-slate-100 font-bold text-slate-900 text-sm tracking-tight font-heading">
                  Aa Bb Gg 012345 • Building Businesses.
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0B2545] text-lg">
                    Inter UI
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                    Body & Digital UI
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Body & Technical Copy: High legibility tall x-height font engineered for pristine rendering across mobile screens and formal print documents.
                </p>
                <div className="pt-2 border-t border-slate-100 text-slate-800 text-xs leading-relaxed">
                  Clear operational governance across food, entertainment, agriculture, and laundry care.
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            PNG files generated at 2000px 300-DPI equivalent resolution.
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#07192F] text-white font-bold text-xs sm:text-sm cursor-pointer"
          >
            Close Brand Kit
          </button>
        </div>

      </div>
    </div>
  );
};

