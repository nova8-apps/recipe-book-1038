import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Cuisine, DietaryTag } from '@/types/recipe';

interface AppStore {
  // Favorites
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;

  // Cooked
  cookedIds: string[];
  toggleCooked: (id: string) => void;
  isCooked: (id: string) => boolean;

  // Profile preferences
  preferredCuisines: Cuisine[];
  dietaryRestrictions: DietaryTag[];
  setPreferredCuisines: (cuisines: Cuisine[]) => void;
  setDietaryRestrictions: (tags: DietaryTag[]) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Favorites — seed with 2 recipes already favorited
      favoriteIds: ['1', '5'],
      toggleFavorite: (id) =>
        set((s) => ({
          favoriteIds: s.favoriteIds.includes(id)
            ? s.favoriteIds.filter((fid) => fid !== id)
            : [...s.favoriteIds, id],
        })),
      isFavorite: (id) => get().favoriteIds.includes(id),

      // Cooked
      cookedIds: ['3'],
      toggleCooked: (id) =>
        set((s) => ({
          cookedIds: s.cookedIds.includes(id)
            ? s.cookedIds.filter((cid) => cid !== id)
            : [...s.cookedIds, id],
        })),
      isCooked: (id) => get().cookedIds.includes(id),

      // Preferences
      preferredCuisines: ['Italian', 'Japanese', 'Thai'],
      dietaryRestrictions: [],
      setPreferredCuisines: (cuisines) => set({ preferredCuisines: cuisines }),
      setDietaryRestrictions: (tags) => set({ dietaryRestrictions: tags }),
    }),
    {
      name: 'recipe-book-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
