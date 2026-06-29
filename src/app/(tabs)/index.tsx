import React from 'react';
import { View, Text, ScrollView, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Search, Flame } from 'lucide-react-native';
import { colors } from '@/lib/theme';
import { RECIPES, CUISINES, CUISINE_IMAGES } from '@/lib/demo-data';
import { RecipeCard } from '@/components/RecipeCard';
import { SectionHeader } from '@/components/SectionHeader';

const GREETING = (() => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
})();

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const featured = RECIPES.filter((r) => r.featured);
  const quick = RECIPES.filter((r) => r.cookTime + r.prepTime <= 30);

  return (
    <View className="flex-1 bg-gray-950" testID="home-screen">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ paddingTop: insets.top + 12 }} className="px-5 pb-4">
          <Text className="text-sm text-gray-400">{GREETING}</Text>
          <Text className="mt-1 text-2xl font-bold text-gray-50">
            What are you cooking?
          </Text>
        </View>

        {/* Search bar */}
        <View className="px-5 pb-5">
          <Pressable
            onPress={() => router.push('/(tabs)/search')}
            className="flex-row items-center rounded-2xl bg-gray-900 px-4 py-3.5"
            accessibilityLabel="Search recipes"
            testID="home-search-bar"
          >
            <Search size={18} color={colors.textMuted} />
            <Text className="ml-3 text-sm text-gray-500">Search recipes, ingredients...</Text>
          </Pressable>
        </View>

        {/* Cuisine categories */}
        <SectionHeader title="Cuisines" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          style={{ flexGrow: 0 }}
        >
          {CUISINES.map((cuisine) => (
            <Pressable
              key={cuisine}
              onPress={() => router.push({ pathname: '/(tabs)/search', params: { cuisine } })}
              className="mr-3 items-center"
              accessibilityLabel={`Browse ${cuisine} recipes`}
              testID={`cuisine-${cuisine}`}
            >
              <Image
                source={{ uri: CUISINE_IMAGES[cuisine] }}
                className="h-16 w-16 rounded-full"
                resizeMode="cover"
              />
              <Text className="mt-1.5 text-xs font-medium text-gray-300">{cuisine}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Featured recipes */}
        <View className="mt-6">
          <SectionHeader title="Featured" actionLabel="See all" onAction={() => router.push('/(tabs)/search')} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 8 }}
            style={{ flexGrow: 0 }}
          >
            {featured.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} variant="featured" />
            ))}
          </ScrollView>
        </View>

        {/* Quick recipes (under 30 min) */}
        <View className="mt-6">
          <SectionHeader title="Quick & Easy" />
          <View className="flex-row flex-wrap px-5">
            {quick.slice(0, 4).map((recipe, idx) => (
              <View
                key={recipe.id}
                className="w-1/2 pb-3"
                style={{ paddingLeft: idx % 2 === 0 ? 0 : 6, paddingRight: idx % 2 === 0 ? 6 : 0 }}
              >
                <RecipeCard recipe={recipe} variant="compact" />
              </View>
            ))}
          </View>
        </View>

        {/* Popular right now */}
        <View className="mt-3">
          <SectionHeader title="Popular right now" />
          <View className="mx-5 overflow-hidden rounded-2xl bg-gray-900 p-4">
            <View className="flex-row items-center">
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: colors.primaryMuted }}>
                <Flame size={20} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-gray-50">
                  {RECIPES[1].title}
                </Text>
                <Text className="mt-0.5 text-xs text-gray-400">
                  Trending this week · {RECIPES[1].reviewCount} reviews
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
