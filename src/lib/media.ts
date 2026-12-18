import fs from 'node:fs';
import path from 'node:path';

export interface MediaAsset {
  key: string;
  localPath: string;
  exists: boolean;
  src: string;
  width: number;
  height: number;
  alt: string;
  isTransparentCapable: boolean;
}

interface MediaSpec {
  candidates: string[];
  scanDirs?: string[];
  excludePattern?: RegExp;
  defaultPath?: string;
  fallbackUrl: string;
  width: number;
  height: number;
  alt: string;
}

const IMAGE_EXTENSIONS = ['.png', '.webp', '.avif', '.jpg', '.jpeg', '.svg'];

function expandExtensions(basePathsWithoutExt: string[]): string[] {
  const out: string[] = [];
  for (const base of basePathsWithoutExt) {
    if (/\.[a-z0-9]+$/i.test(base)) {
      out.push(base);
    } else {
      for (const ext of IMAGE_EXTENSIONS) {
        out.push(`${base}${ext}`);
      }
    }
  }
  return out;
}

export const MEDIA_MANIFEST: Record<string, MediaSpec> = {
  logo: {
    candidates: [
      '/Spotlex-World-Logo.png',
      '/Spotlex-World-Logo.webp',
      '/Spotlex-World-Logo.svg',
      '/spotlex-world-logo.png',
      ...expandExtensions([
        '/images/brand/Spotlex-World-Logo',
        '/images/brand/spotlex-logo',
        '/images/brand/logo',
        '/images/Spotlex-World-Logo',
        '/images/logo',
      ]),
    ],
    scanDirs: ['/images/brand'],
    defaultPath: '/Spotlex-World-Logo.png',
    fallbackUrl: '/Spotlex-World-Logo.png',
    width: 180,
    height: 46,
    alt: 'Spotlex World Environmental Solutions Logo',
  },
  heroCutout: {
    candidates: expandExtensions([
      '/images/hero/team-cutout',
      '/images/hero/hero-team',
      '/images/hero/team',
      '/images/hero/hero',
      '/images/team-cutout',
      '/team-cutout',
    ]),
    scanDirs: ['/images/hero'],
    excludePattern: /(backdrop|background|[-_]bg\.)/i,
    fallbackUrl:
      'https://images.unsplash.com/photo-1652303518379-c0ef1c9fb2b1?auto=format&fit=crop&w=1000&q=80',
    width: 1000,
    height: 900,
    alt: 'Spotlex World uniformed environmental technicians and field equipment',
  },
  heroBackdrop: {
    candidates: expandExtensions([
      '/images/hero/hero-backdrop',
      '/images/hero/backdrop',
      '/images/hero/bg',
    ]),
    fallbackUrl:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=75',
    width: 1600,
    height: 900,
    alt: 'Clean thriving green landscape representing sustainable environmental management',
  },
  authorFemi: {
    candidates: expandExtensions([
      '/images/authors/femi-kinrin',
      '/images/authors/author',
      '/images/femi-kinrin',
      '/femi-kinrin',
    ]),
    scanDirs: ['/images/authors'],
    fallbackUrl: '',
    width: 400,
    height: 400,
    alt: 'Femi Kinrin G.S., CWMgr, MIEPN — Managing Consultant & CEO of Spotlex World',
  },
  aboutStewardship: {
    candidates: expandExtensions([
      '/images/about/field-stewardship',
      '/images/about/stewardship',
      '/images/about/about',
    ]),
    scanDirs: ['/images/about'],
    fallbackUrl:
      'https://images.unsplash.com/photo-1641320201668-1b2bedb4a066?auto=format&fit=crop&w=1200&q=80',
    width: 1200,
    height: 900,
    alt: 'Young tree sapling planted in rich soil representing over 25 years of Spotlex World environmental stewardship',
  },
  cleanCultureClub: {
    candidates: expandExtensions([
      '/images/community/clean-culture-club',
      '/images/community/clean-culture',
    ]),
    scanDirs: ['/images/community'],
    fallbackUrl:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 750,
    alt: 'Community environmental outreach and Clean Culture Club advocacy program',
  },
  'service:cleaning-services': {
    candidates: expandExtensions(['/images/services/cleaning-services']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1581578731548-c64645cc6952?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Commercial and institutional deep cleaning team sanitizing facility surfaces',
  },
  'service:waste-management': {
    candidates: expandExtensions(['/images/services/waste-management']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Structured waste sorting, collection, and compliant environmental disposal',
  },
  'service:fumigation-pest-control': {
    candidates: expandExtensions(['/images/services/fumigation-pest-control']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Licensed fumigation and preventive pest control specialist inspecting property perimeter',
  },
  'service:gardening-landscaping': {
    candidates: expandExtensions(['/images/services/gardening-landscaping']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Manicured corporate grounds, landscaping, and environmental tree planting',
  },
  'service:septic-system-management': {
    candidates: expandExtensions(['/images/services/septic-system-management']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Industrial septic evacuation and soak-away infrastructure maintenance',
  },
  'service:environmental-consultancy': {
    candidates: expandExtensions(['/images/services/environmental-consultancy']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Environmental regulatory compliance audit and sustainability advisory consultation',
  },
  'service:training-manpower-development': {
    candidates: expandExtensions(['/images/services/training-manpower-development']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Hands-on environmental services training and occupational safety workshop',
  },
  'service:workspace-event-rentals': {
    candidates: expandExtensions(['/images/services/workspace-event-rentals']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Modern co-working space, serviced offices, and training event hall in Rayfield, Jos',
  },
  'service:products-equipment-rentals': {
    candidates: expandExtensions(['/images/services/products-equipment-rentals']),
    fallbackUrl:
      'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1200&q=75',
    width: 1200,
    height: 800,
    alt: 'Commercial sanitation products, eco-safe chemicals, and environmental equipment rentals',
  },
};

function publicPathExists(publicRelativePath: string): boolean {
  try {
    const normalized = publicRelativePath.replace(/^\/+/, '');
    const fullPath = path.join(process.cwd(), 'public', normalized);
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

function findFirstImageInDir(dirRelativePath: string, excludePattern?: RegExp): string | null {
  try {
    const normalized = dirRelativePath.replace(/^\/+/, '');
    const fullDir = path.join(process.cwd(), 'public', normalized);
    if (!fs.existsSync(fullDir) || !fs.statSync(fullDir).isDirectory()) {
      return null;
    }

    const entries = fs.readdirSync(fullDir).sort();
    for (const file of entries) {
      if (file.startsWith('.')) continue;
      if (excludePattern && excludePattern.test(file)) continue;
      const ext = path.extname(file).toLowerCase();
      if (!IMAGE_EXTENSIONS.includes(ext)) continue;
      const fullFile = path.join(fullDir, file);
      if (fs.statSync(fullFile).isFile()) {
        return `/${normalized}/${file}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

function findPublicRootMatch(keyword: RegExp): string | null {
  try {
    const publicDir = path.join(process.cwd(), 'public');
    if (!fs.existsSync(publicDir)) return null;
    const entries = fs.readdirSync(publicDir).sort();
    for (const file of entries) {
      const ext = path.extname(file).toLowerCase();
      if (!IMAGE_EXTENSIONS.includes(ext)) continue;
      if (keyword.test(file)) {
        const fullFile = path.join(publicDir, file);
        if (fs.statSync(fullFile).isFile()) {
          return `/${file}`;
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function resolveMediaSlot(key: string): MediaAsset {
  const spec = MEDIA_MANIFEST[key];
  if (!spec) {
    return {
      key,
      localPath: '',
      exists: false,
      src: MEDIA_MANIFEST.aboutStewardship.fallbackUrl,
      width: 1200,
      height: 800,
      alt: 'Spotlex World Environmental Solutions',
      isTransparentCapable: false,
    };
  }

  let matchedPath: string | null = null;

  // 1. Check explicit prioritized candidate paths
  for (const candidate of spec.candidates) {
    if (publicPathExists(candidate)) {
      matchedPath = candidate;
      break;
    }
  }

  // 2. Scan dedicated slot directories (accepts custom user filenames!)
  if (!matchedPath && spec.scanDirs) {
    for (const dir of spec.scanDirs) {
      matchedPath = findFirstImageInDir(dir, spec.excludePattern);
      if (matchedPath) break;
    }
  }

  // 3. Fallback root scan for logo or hero/team assets dropped straight in public/
  if (!matchedPath && key === 'logo') {
    matchedPath = findPublicRootMatch(/logo/i);
  }
  if (!matchedPath && key === 'heroCutout') {
    matchedPath = findPublicRootMatch(/(hero|team|cutout)/i);
  }

  const resolvedSrc = matchedPath || spec.defaultPath || spec.fallbackUrl;
  const isTransparentCapable = /\.(png|webp|avif|svg)$/i.test(resolvedSrc);

  return {
    key,
    localPath: matchedPath || spec.defaultPath || '',
    exists: Boolean(matchedPath),
    src: resolvedSrc,
    width: spec.width,
    height: spec.height,
    alt: spec.alt,
    isTransparentCapable,
  };
}