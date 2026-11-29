import { getImage } from 'astro:assets';
import lanternLight from '@/assets/images/lantern-light.png';
import lanternDark from '@/assets/images/lantern-dark.png';
import lampLight from '@/assets/images/lamp-light.png';
import lampDark from '@/assets/images/lamp-dark.png';

const webp = (src: ImageMetadata) => getImage({ src, format: 'webp' });

export const artwork = {
  lantern: { light: await webp(lanternLight), dark: await webp(lanternDark) },
  lamp: { light: await webp(lampLight), dark: await webp(lampDark) },
};
