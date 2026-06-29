import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Heart, ChefHat, Check } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors } from '@/lib/theme';
import { RECIPES } from '@/lib/demo-data';
import { useAppStore } from '@/lib/store';
import { RecipeCard } from '@/components/RecipeCard';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const cookedIds = useAppStore((s) => s.cookedIds);
  const toggleCooked = useAppStore((s) => s.toggleCooked);

  const favoriteRecipes = useMemo(
    () => RECIPES.filter((r) => favoriteIds.includes(r.id)),
    [favoriteIds]
  );

  const cookedCount = useMemo(
    () => favoriteRecipes.filter((r) => cookedIds.includes(r.id)).length,
    [favoriteRecipes, cookedIds]
  );

  return (
    <View className="flex-1 bg-gray-950" testID="favorites-screen">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header — stats strip */}
        <View style={{ paddingTop: insets.top + 16 }} className="px-5 pb-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-2xl font-bold text-gray-50">Favorites</Text>
              <Text className="mt-1 text-sm text-gray-400">
                {favoriteRecipes.length} saved · {cookedCount} cooked
              </Text>
            </View>
            <View
              className="h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: colors.primaryMuted }}
            >
              <Heart size={22} color={colors.primary} fill={colors.primary} />
            </View>
          </View>
        </View>

        {/* Progress bar */}
        {favoriteRecipes.length > 0 ? (
          <View className="mx-5 mb-5 overflow-hidden rounded-full bg-gray-900">
            <View className="h-2 flex-row">
              <View
                className="h-2 rounded-full"
                style={{
                  backgroundColor: colors.primary,
                  width: `${(cookedCount / favoriteRecipes.length) * 100}%`,
                }}
              />
            </View>
            <View className="flex-row items-center justify-between px-4 py-2.5">
              <Text className="text-xs text-gray-400">Cooking progress</Text>
              <Text className="text-xs font-medium" style={{ color: colors.primary }}>
                {Math.round((cookedCount / favoriteRecipes.length) * 100)}%
              </Text>
            </View>
          </View>
        ) : null}

        {/* Favorites list */}
        {favoriteRecipes.length === 0 ? (
          <View className="mt-20 items-center px-8">
            <Heart size={56} color={colors.textMuted} />
            <Text className="mt-4 text-lg font-semibold text-gray-300">
              No favorites yet
            </Text>
            <Text className="mt-2 text-center text-sm text-gray-500">
              Tap the heart icon on any recipe to save it here for quick access
            </Text>
          </View>
        ) : (
          <View className="px-5">
            {favoriteRecipes.map((recipe) => {
              const cooked = cookedIds.includes(recipe.id);
              return (
                <View key={recipe.id} className="mb-3">
                  <RecipeCard recipe={recipe} variant="horizontal" />
                  <CookedButton
                    cooked={cooked}
                    onPress={() => toggleCooked(recipe.id)}
                    recipeName={recipe.title}
                  />
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function CookedButton({
  cooked,
  onPress,
  recipeName,
}: {
  cooked: boolean;
  onPress: () => void;
  recipeName: string;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.92, { damping: 12, stiffness: 300 });
    setTimeout(() => {
      scale.value = withSpring(1, { damping: 12, stiffness: 300 });
    }, 120);
    onPress();
    if (Platform.OS !== 'web') {
      try {
        const Haptics = require('expo-haptics');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    }
  };

  return (
    <Animated.View style={animStyle} className="-mt-1 ml-auto mr-0">
      <Pressable
        onPress={handlePress}
        className={`flex-row items-center rounded-full px-3.5 py-1.5 ${cooked ? '' : 'bg-gray-800'}`}
        style={cooked ? { backgroundColor: colors.primaryMuted } : undefined}
        accessibilityLabel={cooked ? `Mark ${recipeName} as not cooked` : `Mark ${recipeName} as cooked`}
        testID={`cooked-btn-${recipeName.toLowerCase().replace(/\s/g, '-')}`}
      >
        {cooked ? (
          <Check size={14} color={colors.primary} />
        ) : (
          <ChefHat size={14} color={colors.textSecondary} />
        )}
        <Text
          className="ml-1.5 text-xs font-medium"
          style={{ color: cooked ? colors.primary : colors.textSecondary }}
        >
          {cooked ? 'Cooked' : 'Mark cooked'}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
