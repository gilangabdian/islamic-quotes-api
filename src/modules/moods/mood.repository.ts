import { MOODS } from '../../data/moods';
import type { Mood, MoodSlug } from './mood.schema';

export interface IMoodRepository {
  findAll(): readonly Mood[];
  findBySlug(slug: MoodSlug): Mood | undefined;
}

export class StaticMoodRepository implements IMoodRepository {
  private readonly moods: readonly Mood[];
  private readonly moodMap: ReadonlyMap<MoodSlug, Mood>;

  constructor(moods: readonly Mood[] = MOODS) {
    this.moods = moods;
    this.moodMap = new Map(moods.map((mood) => [mood.slug, mood]));
  }

  findAll(): readonly Mood[] {
    return this.moods;
  }

  findBySlug(slug: MoodSlug): Mood | undefined {
    return this.moodMap.get(slug);
  }
}

export const moodRepository: IMoodRepository = new StaticMoodRepository();
