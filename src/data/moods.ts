import type { Mood } from '../modules/moods/mood.schema.js';

export const MOODS: readonly Mood[] = [
  {
    slug: 'anxious',
    label: {
      id: 'Cemas',
      en: 'Anxious',
    },
    description: {
      id: 'Saat hati gelisah, khawatir, atau terlalu banyak memikirkan hal yang belum terjadi.',
      en: 'When feeling worried, restless, or overwhelmed by uncertainty.',
    },
  },
  {
    slug: 'heartbroken',
    label: {
      id: 'Patah Hati',
      en: 'Heartbroken',
    },
    description: {
      id: 'Saat bersedih, kecewa, kehilangan, atau merasa luka batin yang dalam.',
      en: 'When experiencing grief, disappointment, loss, or emotional pain.',
    },
  },
  {
    slug: 'unmotivated',
    label: {
      id: 'Kurang Semangat',
      en: 'Unmotivated',
    },
    description: {
      id: 'Saat kehilangan arah, malas bergerak, atau butuh dorongan untuk konsisten berjuang.',
      en: 'When feeling stuck, low on drive, or in need of steady encouragement.',
    },
  },
  {
    slug: 'grateful',
    label: {
      id: 'Bersyukur',
      en: 'Grateful',
    },
    description: {
      id: 'Saat ingin merenungi nikmat Allah, menjaga kerendahan hati, dan menambah rasa syukur.',
      en: 'When reflecting on blessings, cultivating contentment, and thanking Allah.',
    },
  },
  {
    slug: 'repentant',
    label: {
      id: 'Ingin Taubat',
      en: 'Repentant',
    },
    description: {
      id: 'Saat merasa bersalah, ingin kembali kepada Allah, dan memohon ampunan-Nya.',
      en: 'When seeking forgiveness, returning to Allah, and starting anew with hope.',
    },
  },
  {
    slug: 'tired',
    label: {
      id: 'Lelah',
      en: 'Tired',
    },
    description: {
      id: 'Saat fisik dan pikiran terasa berat menghadapi ujian atau rutinitas hidup.',
      en: 'When feeling physically or mentally drained from life trials and responsibilities.',
    },
  },
  {
    slug: 'angry',
    label: {
      id: 'Marah',
      en: 'Angry',
    },
    description: {
      id: 'Saat emosi memuncak, tersinggung, atau sedang berjuang menahan amarah.',
      en: 'When emotions flare, feeling provoked, or struggling to restrain anger.',
    },
  },
  {
    slug: 'lonely',
    label: {
      id: 'Kesepian',
      en: 'Lonely',
    },
    description: {
      id: 'Saat merasa sendiri, terasing, atau seperti tidak ada yang benar-benar memahami.',
      en: 'When feeling alone, isolated, or misunderstood by those around you.',
    },
  },
  {
    slug: 'confused',
    label: {
      id: 'Bimbang',
      en: 'Confused',
    },
    description: {
      id: 'Saat bingung menentukan pilihan hidup, butuh petunjuk, dan ingin memantapkan tawakal.',
      en: 'When uncertain about life decisions, seeking guidance, and grounding your heart in tawakkul.',
    },
  },
  {
    slug: 'distracted',
    label: {
      id: 'Terlena',
      en: 'Distracted',
    },
    description: {
      id: 'Saat hati terlena oleh gemerlap dunia, terlalu sibuk mengejar materi, atau butuh pengingat muhasabah.',
      en: 'When caught up in worldly distractions, chasing excess, or needing a humbling reminder of accountability.',
    },
  },
  {
    slug: 'empty',
    label: {
      id: 'Hampa',
      en: 'Empty',
    },
    description: {
      id: 'Saat hati terasa kosong, mati rasa, mempertanyakan makna hidup, atau merasa tidak cukup layak untuk bahagia.',
      en: 'When feeling hollow, numb, questioning your purpose, or struggling to believe you are worthy of peace and joy.',
    },
  },
] as const;
