import React, { useMemo } from 'react';
import { View, Text, Image, ScrollView, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Heart,
  Clock,
  Users,
  Flame,
  Star,
  ChefHat,
  Check,
} from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors } from '@/lib/theme';
import { RECIPES } from '@/lib/demo-data';
import { useAppStore } from '@/lib/store';

export default function RecipeDetailScreen() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const recipe = useMemo(() => RECIPES.find((r) => r.id === id), [id]);

  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const cookedIds = useAppStore((s) => s.cookedIds);
  const toggleCooked = useAppStore((s) => s.toggleCooked);

  const isFav = recipe ? favoriteIds.includes(recipe.id) : false;
  const isCooked = recipe ? cookedIds.includes(recipe.id) : false;

  const heartScale = useSharedValue(1);
  const heartAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handleFavorite = () => {
    if (!recipe) return;
    heartScale.value = withSpring(1.3, { damping: 10, stiffness: 400 });
    setTimeout(() => {
      heartScale.value = withSpring(1, { damping: 10, stiffness: 400 });
    }, 150);
    toggleFavorite(recipe.id);
    if (Platform.OS !== 'web') {
      try {
        const Haptics = require('expo-haptics');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    }
  };

  if (!recipe) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-950">
        <Text className="text-base text-gray-400">Recipe not found</Text>
      </View>
    );
  }

  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <View className="flex-1 bg-gray-950" testID="recipe-detail-screen">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image */}
        <View className="relative">
          <Image
            source={{ uri: recipe.imageUrl }}
            className="h-72 w-full"
            resizeMode="cover"
          />
          {/* Gradient overlay */}
          <View className="absolute inset-0 bg-black/30" />

          {/* Back + Favorite */}
          <View
            style={{ top: insets.top + 8 }}
            className="absolute left-4 right-4 flex-row items-center justify-between"
          >
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full bg-black/40"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Go back"
              testID="back-btn"
            >
              <ArrowLeft size={20} color="#fff" />
            </Pressable>
            <Pressable
              onPress={handleFavorite}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel={isFav ? 'Remove from favorites' : 'Add to favorites'}
              testID="detail-fav-btn"
            >
              <Animated.View
                style={heartAnimStyle}
                className="h-10 w-10 items-center justify-center rounded-full bg-black/40"
              >
                <Heart
                  size={20}
                  color={isFav ? colors.primary : '#fff'}
                  fill={isFav ? colors.primary : 'transparent'}
                />
              </Animated.View>
            </Pressable>
          </View>

          {/* Difficulty badge */}
          <View className="absolute bottom-4 left-4">
            <View className="rounded-full bg-black/50 px-3 py-1">
              <Text className="text-xs font-medium text-white">{recipe.difficulty}</Text>
            </View>
          </View>
        </View>

        {/* Title section */}
        <View className="px-5 pt-5">
          <Text className="text-2xl font-bold text-gray-50">{recipe.title}</Text>
          <Text className="mt-2 text-sm leading-5 text-gray-400">
            {recipe.description}
          </Text>

          {/* Rating */}
          <View className="mt-3 flex-row items-center">
            <Star size={16} color={colors.star} fill={colors.star} />
            <Text className="ml-1.5 text-sm font-semibold text-gray-200">
              {recipe.rating}
            </Text>
            <Text className="ml-1 text-sm text-gray-500">
              ({recipe.reviewCount} reviews)
            </Text>
          </View>

          {/* Tags */}
          {recipe.tags.length > 0 ? (
            <View className="mt-3 flex-row flex-wrap">
              {recipe.tags.map((tag) => (
                <View
                  key={tag}
                  className="mb-1.5 mr-2 rounded-full px-3 py-1"
                  style={{ backgroundColor: colors.primaryMuted }}
                >
                  <Text className="text-xs font-medium" style={{ color: colors.primary }}>
                    {tag}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>

        {/* Stats cards */}
        <View className="mx-5 mt-5 flex-row rounded-2xl bg-gray-900 p-4">
          <StatPill icon={Clock} value={`${totalTime}m`} label="Total" />
          <StatPill icon={Flame} value={`${recipe.calories}`} label="Calories" />
          <StatPill icon={Users} value={`${recipe.servings}`} label="Servings" />
          <StatPill icon={ChefHat} value={`${recipe.prepTime}m`} label="Prep" />
        </View>

        {/* Mark as cooked */}
        <View className="mx-5 mt-4">
          <Pressable
            onPress={() => {
              if (recipe) toggleCooked(recipe.id);
              if (Platform.OS !== 'web') {
                try {
                  const Haptics = require('expo-haptics');
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                } catch {}
              }
            }}
            className={`flex-row items-center justify-center rounded-2xl py-3.5 ${isCooked ? '' : 'bg-gray-900'}`}
            style={isCooked ? { backgroundColor: colors.primaryMuted } : undefined}
            accessibilityLabel={isCooked ? 'Mark as not cooked' : 'Mark as cooked'}
            testID="mark-cooked-btn"
          >
            {isCooked ? (
              <Check size={18} color={colors.primary} />
            ) : (
              <ChefHat size={18} color={colors.textSecondary} />
            )}
            <Text
              className="ml-2 text-sm font-semibold"
              style={{ color: isCooked ? colors.primary : colors.textSecondary }}
            >
              {isCooked ? 'Cooked!' : 'Mark as cooked'}
            </Text>
          </Pressable>
        </View>

        {/* Ingredients */}
        <View className="mt-6 px-5">
          <Text className="mb-3 text-lg font-bold text-gray-50">Ingredients</Text>
          <View className="rounded-2xl bg-gray-900 p-4">
            {recipe.ingredients.map((ing, idx) => (
              <View
                key={`${ing.name}-${idx}`}
                className={`flex-row items-center justify-between py-2.5 ${idx < recipe.ingredients.length - 1 ? 'border-b border-white/5' : ''}`}
              >
                <View className="flex-row items-center">
                  <View className="mr-3 h-2 w-2 rounded-full" style={{ backgroundColor: colors.primary }} />
                  <Text className="text-sm text-gray-200">{ing.name}</Text>
                </View>
                <Text className="text-sm text-gray-400">
                  {ing.amount} {ing.unit}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Steps */}
        <View className="mt-6 px-5">
          <Text className="mb-3 text-lg font-bold text-gray-50">Instructions</Text>
          {recipe.steps.map((step) => (
            <View key={step.number} className="mb-4">
              {step.imageUrl ? (
                <Image
                  source={{ uri: step.imageUrl }}
                  className="mb-3 h-44 w-full rounded-2xl"
                  resizeMode="cover"
                />
              ) : null}
              <View className="flex-row">
                <View
                  className="mr-3 h-7 w-7 items-center justify-center rounded-full"
                  style={{ backgroundColor: colors.primaryMuted }}
                >
                  <Text className="text-xs font-bold" style={{ color: colors.primary }}>
                    {step.number}
                  </Text>
                </View>
                <Text className="flex-1 text-sm leading-5 text-gray-300">
                  {step.instruction}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function StatPill({
  icon: IconComp,
  value,
  label,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
}) {
  return (
    <View className="flex-1 items-center">
      <IconComp size={16} color={colors.primary} />
      <Text className="mt-1 text-sm font-bold text-gray-100">{value}</Text>
      <Text className="mt-0.5 text-xs text-gray-500">{label}</Text>
    </View>
  );
}
