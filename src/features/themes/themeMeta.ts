/**
 * Lightweight theme metadata used by the landing page and (from Phase 2) the template gallery.
 * Full render configs (typography, decorations, page layouts) extend these ids in Phase 2/4.
 */
export interface ThemeMeta {
  id: string;
  name: string;
  blurb: string;
  bg: string;       // CSS background for previews
  fg: string;       // primary text colour
  accent: string;
  font: string;     // CSS font-family
  weight: number;
}

export const THEME_META: ThemeMeta[] = [
  { id: 'midnight-gold', name: 'Midnight Gold', blurb: 'Premium black and gold.', bg: 'linear-gradient(160deg,#0B0B10,#1A1710)', fg: '#F4E3B1', accent: '#D9A441', font: 'Georgia, serif', weight: 700 },
  { id: 'royal-celebration', name: 'Royal Celebration', blurb: 'Elegant deep purple and gold.', bg: 'linear-gradient(160deg,#2B1459,#4B1D7A)', fg: '#FFF3CF', accent: '#E8BD5B', font: 'Georgia, serif', weight: 700 },
  { id: 'romantic-hearts', name: 'Romantic Hearts', blurb: 'Soft pink and warm red.', bg: 'linear-gradient(160deg,#FFE3EA,#FFC2D1)', fg: '#8E1B3C', accent: '#E0245E', font: '"Bricolage Grotesque", sans-serif', weight: 800 },
  { id: 'friendship-forever', name: 'Friendship Forever', blurb: 'Fun, bright and playful.', bg: 'linear-gradient(160deg,#FFE066,#FFB347)', fg: '#2A1B00', accent: '#FF5A36', font: '"Bricolage Grotesque", sans-serif', weight: 800 },
  { id: 'family-memories', name: 'Family Memories', blurb: 'Warm, gentle and emotional.', bg: 'linear-gradient(160deg,#F7E4D0,#EBC9A6)', fg: '#4A2C17', accent: '#B8582B', font: 'Georgia, serif', weight: 600 },
  { id: 'fireworks-night', name: 'Fireworks Night', blurb: 'Colourful midnight celebration.', bg: 'linear-gradient(160deg,#080B24,#1B1050)', fg: '#FFFFFF', accent: '#FF4D8D', font: '"Bricolage Grotesque", sans-serif', weight: 800 },
  { id: 'minimal-white', name: 'Minimal White', blurb: 'Clean, calm and quiet.', bg: '#FAFAFA', fg: '#18181B', accent: '#71717A', font: '"Plus Jakarta Sans", sans-serif', weight: 700 },
  { id: 'galaxy-dreams', name: 'Galaxy Dreams', blurb: 'A dark cosmic night sky.', bg: 'linear-gradient(160deg,#0A0420,#2A1060 60%,#0B3A6B)', fg: '#E6E0FF', accent: '#8F7CFF', font: '"Plus Jakarta Sans", sans-serif', weight: 700 },
  { id: 'luxury-black', name: 'Luxury Black', blurb: 'Dark, sharp and refined.', bg: '#0A0A0A', fg: '#FFFFFF', accent: '#C9C9C9', font: '"Bricolage Grotesque", sans-serif', weight: 700 },
  { id: 'festive-celebration', name: 'Festive Celebration', blurb: 'Loud, colourful and joyful.', bg: 'linear-gradient(160deg,#00A896,#028090)', fg: '#FFFFFF', accent: '#FFD23F', font: '"Bricolage Grotesque", sans-serif', weight: 800 },
];
