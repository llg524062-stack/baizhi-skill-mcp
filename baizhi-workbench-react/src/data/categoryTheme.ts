import { SkillCategory } from '../types/skill';

export const CATEGORY_THEME: Record<
  SkillCategory,
  { accent: string; bg: string; glow: string; emoji: string }
> = {
  法律咨询: {
    accent: '#6366F1',
    bg: 'rgba(99, 102, 241, 0.1)',
    glow: 'rgba(99, 102, 241, 0.25)',
    emoji: '⚖️',
  },
  开发: {
    accent: '#165DFF',
    bg: 'rgba(22, 93, 255, 0.1)',
    glow: 'rgba(22, 93, 255, 0.25)',
    emoji: '💻',
  },
  财务分析: {
    accent: '#10B981',
    bg: 'rgba(16, 185, 129, 0.1)',
    glow: 'rgba(16, 185, 129, 0.25)',
    emoji: '📊',
  },
  办公: {
    accent: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.1)',
    glow: 'rgba(245, 158, 11, 0.25)',
    emoji: '📋',
  },
  其他: {
    accent: '#8B5CF6',
    bg: 'rgba(139, 92, 246, 0.1)',
    glow: 'rgba(139, 92, 246, 0.25)',
    emoji: '✨',
  },
};

/** 每个 skill 的专属 emoji，未命中则回退到分类 emoji */
export const SKILL_EMOJI: Record<string, string> = {
  'legal-contract-review': '⚖️',
  'legal-case-search': '📚',
  'dev-code-review': '🔍',
  'dev-api-doc': '📄',
  'dev-sql-optimizer': '🗄️',
  'finance-report': '📈',
  'finance-budget': '💰',
  'office-meeting': '📝',
  'office-email': '✉️',
  'office-weekly': '📅',
  'other-translate': '🌐',
  'other-data-viz': '📉',
  'created-custom-1': '📡',
};

export function getSkillEmoji(skillId: string, category: SkillCategory): string {
  return SKILL_EMOJI[skillId] ?? CATEGORY_THEME[category].emoji;
}
