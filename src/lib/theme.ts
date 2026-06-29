// Recipe Book — design tokens
export const colors = {
  // Accent — rose for Food/Recipes
  primary: '#f43f5e',        // rose-500
  primaryLight: '#fb7185',   // rose-400
  primaryMuted: 'rgba(244,63,94,0.15)',
  primarySubtle: 'rgba(244,63,94,0.08)',

  // Surfaces (dark mode)
  bg: '#030712',             // gray-950
  card: '#111827',           // gray-900
  nested: '#1f2937',         // gray-800
  input: '#374151',          // gray-700

  // Surfaces (elevated)
  surfaceElevated: '#1f2937',

  // Text
  textPrimary: '#f9fafb',    // gray-50
  textSecondary: '#9ca3af',  // gray-400
  textMuted: '#6b7280',      // gray-500

  // Borders
  border: 'rgba(255,255,255,0.08)',
  borderStrong: '#374151',

  // Semantic
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
  star: '#fbbf24',           // amber-400
} as const;
