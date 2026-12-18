import type { MetadataRoute } from 'next';
import { COMPANY } from '@/data/company';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY.fullName,
    short_name: COMPANY.brandName,
    description:
      'Environmental management, waste management, commercial cleaning, fumigation, septic evacuation, consultancy, and training in Jos, Plateau State, Nigeria.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0e4d29',
    icons: [
      {
        src: '/Spotlex-World-Logo.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  };
}