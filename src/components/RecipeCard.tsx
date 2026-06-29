import React from 'react';
import { View, Text, Image, Pressable, Platform } from 'react-native';
import { Heart, Clock, Star, ChefHat } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors } from '@/lib/theme';
import { useAppStore } from '@/lib/store';
import type { Recipe } from '@/types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  variant?: 'featured' | 'compact' | 'horizontal';
}

export function RecipeCard({ recipe, variant = 'compact' }: RecipeCardProps) {
  const router = useRouter();
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const isFav = favoriteIds.includes(recipe.id);

  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const heartAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 300 });
    setTimeout(() => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }, 100);
    router.push(`/recipe/${recipe.id}`);
  };

  const handleFavorite = () => {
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

  if (variant === 'featured') {
    return (
      <Animated.View style={animStyle}>
        <Pressable
          onPress={handlePress}
          className="mr-4 w-72 overflow-hidden rounded-2xl bg-gray-900"
          accessibilityLabel={`View recipe: ${recipe.title}`}
          testID={`featured-recipe-${recipe.id}`}
        >
          <Image
            source={{ uri: recipe.imageUrl }}
            className="h-44 w-full"
            resizeMode="cover"
          />
          <View className="absolute right-3 top-3">
            <Pressable
              onPress={handleFavorite}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel={isFav ? 'Remove from favorites' : 'Add to favorites'}
              testID={`fav-btn-${recipe.id}`}
            >
              <Animated.View
                style={heartAnimStyle}
                className="h-9 w-9 items-center justify-center rounded-full bg-black/40"
              >
                <Heart
                  size={18}
                  color={isFav ? colors.primary : '#fff'}
                  fill={isFav ? colors.primary : 'transparent'}
                />
              </Animated.View>
            </Pressable>
          </View>
          <View className="p-4">
            <Text className="text-base font-semibold text-gray-50" numberOfLines={1}>
              {recipe.title}
            </Text>
            <Text className="mt-1 text-xs text-gray-400" numberOfLines={1}>
              {recipe.cuisine} · {recipe.difficulty}
            </Text>
            <View className="mt-2 flex-row items-center">
              <Star size={13} color={colors.star} fill={colors.star} />
              <Text className="ml-1 text-xs font-medium text-gray-300">
                {recipe.rating}
              </Text>
              <Text className="ml-1 text-xs text-gray-500">
                ({recipe.reviewCount})
              </Text>
              <View className="mx-2 h-3 w-px bg-gray-700" />
              <Clock size={13} color={colors.textSecondary} />
              <Text className="ml-1 text-xs text-gray-400">
                {recipe.cookTime + recipe.prepTime} min
              </Text>
            </View>
          </View>
        </Pressable>
      </Animated.View>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Animated.View style={animStyle}>
        <Pressable
          onPress={handlePress}
          className="mb-3 flex-row overflow-hidden rounded-2xl bg-gray-900 p-3"
          accessibilityLabel={`View recipe: ${recipe.title}`}
          testID={`horizontal-recipe-${recipe.id}`}
        >
          <Image
            source={{ uri: recipe.imageUrl }}
            className="h-24 w-24 rounded-xl"
            resizeMode="cover"
          />
          <View className="ml-3 flex-1 justify-center">
            <Text className="text-base font-semibold text-gray-50" numberOfLines={1}>
              {recipe.title}
            </Text>
            <Text className="mt-1 text-xs text-gray-400" numberOfLines={1}>
              {recipe.cuisine} · {recipe.difficulty}
            </Text>
            <View className="mt-2 flex-row items-center">
              <Star size={12} color={colors.star} fill={colors.star} />
              <Text className="ml-1 text-xs font-medium text-gray-300">
                {recipe.rating}
              </Text>
              <View className="mx-2 h-3 w-px bg-gray-700" />
              <Clock size={12} color={colors.textSecondary} />
              <Text className="ml-1 text-xs text-gray-400">
                {recipe.cookTime + recipe.prepTime} min
              </Text>
              <View className="mx-2 h-3 w-px bg-gray-700" />
              <Text className="text-xs text-gray-400">{recipe.calories} cal</Text>
            </View>
          </View>
          <View className="justify-center">
            <Pressable
              onPress={handleFavorite}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel={isFav ? 'Remove from favorites' : 'Add to favorites'}
              testID={`fav-h-btn-${recipe.id}`}
            >
              <Animated.View style={heartAnimStyle}>
                <Heart
                  size={20}
                  color={isFav ? colors.primary : colors.textMuted}
                  fill={isFav ? colors.primary : 'transparent'}
                />
              </Animated.View>
            </Pressable>
          </View>
        </Pressable>
      </Animated.View>
    );
  }

  // Compact (grid)
  return (
    <Animated.View style={[animStyle, { flex: 1 }]}>
      <Pressable
        onPress={handlePress}
        className="flex-1 overflow-hidden rounded-2xl bg-gray-900"
        accessibilityLabel={`View recipe: ${recipe.title}`}
        testID={`compact-recipe-${recipe.id}`}
      >
        <Image
          source={{ uri: recipe.imageUrl }}
          className="h-32 w-full"
          resizeMode="cover"
        />
        <View className="absolute right-2 top-2">
          <Pressable
            onPress={handleFavorite}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityLabel={isFav ? 'Remove from favorites' : 'Add to favorites'}
            testID={`fav-c-btn-${recipe.id}`}
          >
            <Animated.View
              style={heartAnimStyle}
              className="h-7 w-7 items-center justify-center rounded-full bg-black/40"
            >
              <Heart
                size={14}
                color={isFav ? colors.primary : '#fff'}
                fill={isFav ? colors.primary : 'transparent'}
              />
            </Animated.View>
          </Pressable>
        </View>
        <View className="p-3">
          <Text className="text-sm font-semibold text-gray-50" numberOfLines={1}>
            {recipe.title}
          </Text>
          <View className="mt-1.5 flex-row items-center">
            <Star size={11} color={colors.star} fill={colors.star} />
            <Text className="ml-1 text-xs text-gray-400">{recipe.rating}</Text>
            <View className="mx-1.5 h-2.5 w-px bg-gray-700" />
            <Clock size={11} color={colors.textSecondary} />
            <Text className="ml-1 text-xs text-gray-400">
              {recipe.cookTime + recipe.prepTime}m
            </Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}
