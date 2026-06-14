export interface Milestone {
  id: string
  label: string
  points: number
  type: 'text' | 'image'
  prompt: string
}

export interface Concept {
  id: string
  level_id: number
  slug: string
  title: string
  definition: string
  milestones: Milestone[]
  sort_order: number
}

export interface ConceptProgress {
  id: string
  concept_id: string
  milestone_id: string
  completed: boolean
  completed_at: string | null
  points_earned: number
  response_text: string | null
  image_url: string | null
}

export interface ConceptWithProgress extends Concept {
  progress: ConceptProgress[]
  total_points_earned: number
}

export interface JournalEntry {
  id: string
  entry_date: string
  what_clicked: string | null
  questions: string | null
  insights: string | null
  concepts_studied: string[]
  resources: Resource[]
  updated_at: string
}

export interface Resource {
  type: 'video' | 'article' | 'other'
  label: string
  url: string
}

export interface LessonLearned {
  id: string
  learned_at: string
  category: 'market-mechanics' | 'price-action' | 'psychology' | 'technical'
  realization: string
  trading_impact: string
  confidence: number
  linked_concepts: string[]
}

export interface UserStats {
  total_points: number
  level1_points: number
  level2_points: number
  level1_complete: boolean
  level2_complete: boolean
  current_streak: number
  longest_streak: number
  total_journal_entries: number
}
