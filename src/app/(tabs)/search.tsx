import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { Search as SearchIcon, X, SlidersHorizontal } from 'lucide-react-native';
import { colors } from '@/lib/theme';
import { RECIPES, CUISINES, DIETARY_TAGS } from '@/lib/demo-data';
import { RecipeCard } from '@/components/RecipeCard';
import type { Cuisine, DietaryTag } from '@/types/recipe';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ cuisine?: string }>();

  const [query, setQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<Cuisine | null>(
    (params.cuisine as Cuisine) ?? null
  );
  const [selectedTag, setSelectedTag] = useState<DietaryTag | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let results = [...RECIPES];
    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.name.toLowerCase().includes(q))
      );
    }
    if (selectedCuisine) {
      results = results.filter((r) => r.cuisine === selectedCuisine);
    }
    if (selectedTag) {
      results = results.filter((r) => r.tags.includes(selectedTag));
    }
    return results;
  }, [query, selectedCuisine, selectedTag]);

  const toggleCuisine = (c: Cuisine) => {
    setSelectedCuisine((prev) => (prev === c ? null : c));
  };

  const toggleTag = (t: DietaryTag) => {
    setSelectedTag((prev) => (prev === t ? null : t));
  };

  return (
    <View className="flex-1 bg-gray-950" testID="search-screen">
      {/* Search header */}
      <View style={{ paddingTop: insets.top + 8 }} className="px-5 pb-3">
        <View className="flex-row items-center rounded-2xl bg-gray-900 px-4">
          <SearchIcon size={18} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search recipes, ingredients..."
            placeholderTextColor={colors.textMuted}
            className="ml-3 flex-1 py-3.5 text-sm text-gray-50"
            autoCapitalize="none"
            autoCorrect={false}
            testID="search-input"
          />
          {query.length > 0 ? (
            <Pressable
              onPress={() => setQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Clear search"
              testID="clear-search"
            >
              <X size={18} color={colors.textMuted} />
            </Pressable>
          ) : null}
          <Pressable
            onPress={() => setShowFilters((v) => !v)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            className="ml-2"
            accessibilityLabel="Toggle filters"
            testID="toggle-filters"
          >
            <SlidersHorizontal
              size={18}
              color={showFilters ? colors.primary : colors.textMuted}
            />
          </Pressable>
        </View>
      </View>

      {/* Filters */}
      {showFilters ? (
        <View className="pb-2">
          <Text className="mb-2 px-5 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Cuisine
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
            style={{ flexGrow: 0 }}
          >
            {CUISINES.map((c) => {
              const active = selectedCuisine === c;
              return (
                <Pressable
                  key={c}
                  onPress={() => toggleCuisine(c)}
                  className={`mr-2 rounded-full px-4 py-2 ${active ? '' : 'bg-gray-900'}`}
                  style={active ? { backgroundColor: colors.primaryMuted } : undefined}
                  accessibilityLabel={`Filter by ${c}`}
                  testID={`filter-cuisine-${c}`}
                >
                  <Text
                    className="text-xs font-medium"
                    style={{ color: active ? colors.primary : colors.textSecondary }}
                  >
                    {c}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Text className="mb-2 mt-3 px-5 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Dietary
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
            style={{ flexGrow: 0 }}
          >
            {DIETARY_TAGS.map((t) => {
              const active = selectedTag === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => toggleTag(t)}
                  className={`mr-2 rounded-full px-4 py-2 ${active ? '' : 'bg-gray-900'}`}
                  style={active ? { backgroundColor: colors.primaryMuted } : undefined}
                  accessibilityLabel={`Filter by ${t}`}
                  testID={`filter-tag-${t}`}
                >
                  <Text
                    className="text-xs font-medium"
                    style={{ color: active ? colors.primary : colors.textSecondary }}
                  >
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      {/* Results */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-3 text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? 'recipe' : 'recipes'} found
        </Text>
        {filtered.length === 0 ? (
          <View className="mt-16 items-center">
            <SearchIcon size={48} color={colors.textMuted} />
            <Text className="mt-4 text-base font-semibold text-gray-300">
              No recipes found
            </Text>
            <Text className="mt-1 text-center text-sm text-gray-500">
              Try adjusting your filters or search terms
            </Text>
          </View>
        ) : (
          filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} variant="horizontal" />
          ))
        )}
      </ScrollView>
    </View>
  );
}
