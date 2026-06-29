import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  User,
  ChefHat,
  Heart,
  BookOpen,
  Bell,
  Moon,
  Globe,
  ChevronRight,
  Info,
} from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors } from '@/lib/theme';
import { useAppStore } from '@/lib/store';
import { RECIPES, CUISINES, DIETARY_TAGS } from '@/lib/demo-data';
import type { Cuisine, DietaryTag } from '@/types/recipe';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const cookedIds = useAppStore((s) => s.cookedIds);
  const preferredCuisines = useAppStore((s) => s.preferredCuisines);
  const dietaryRestrictions = useAppStore((s) => s.dietaryRestrictions);
  const setPreferredCuisines = useAppStore((s) => s.setPreferredCuisines);
  const setDietaryRestrictions = useAppStore((s) => s.setDietaryRestrictions);

  const totalRecipes = RECIPES.length;

  const toggleCuisine = (c: Cuisine) => {
    if (preferredCuisines.includes(c)) {
      setPreferredCuisines(preferredCuisines.filter((x) => x !== c));
    } else {
      setPreferredCuisines([...preferredCuisines, c]);
    }
    if (Platform.OS !== 'web') {
      try {
        const Haptics = require('expo-haptics');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    }
  };

  const toggleDietary = (t: DietaryTag) => {
    if (dietaryRestrictions.includes(t)) {
      setDietaryRestrictions(dietaryRestrictions.filter((x) => x !== t));
    } else {
      setDietaryRestrictions([...dietaryRestrictions, t]);
    }
    if (Platform.OS !== 'web') {
      try {
        const Haptics = require('expo-haptics');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    }
  };

  return (
    <View className="flex-1 bg-gray-950" testID="profile-screen">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar + name */}
        <View style={{ paddingTop: insets.top + 20 }} className="items-center px-5 pb-6">
          <View
            className="h-20 w-20 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.primaryMuted }}
          >
            <User size={36} color={colors.primary} />
          </View>
          <Text className="mt-3 text-xl font-bold text-gray-50">Home Chef</Text>
          <Text className="mt-1 text-sm text-gray-400">
            Cooking enthusiast
          </Text>
        </View>

        {/* Stats row */}
        <View className="mx-5 mb-6 flex-row rounded-2xl bg-gray-900 p-4">
          <StatItem icon={BookOpen} value={totalRecipes} label="Recipes" />
          <View className="mx-4 w-px bg-gray-800" />
          <StatItem icon={Heart} value={favoriteIds.length} label="Favorites" />
          <View className="mx-4 w-px bg-gray-800" />
          <StatItem icon={ChefHat} value={cookedIds.length} label="Cooked" />
        </View>

        {/* Favorite cuisines */}
        <View className="mb-5">
          <Text className="mb-3 px-5 text-base font-semibold text-gray-50">
            Favorite Cuisines
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
            style={{ flexGrow: 0 }}
          >
            {CUISINES.map((c) => {
              const active = preferredCuisines.includes(c);
              return (
                <Pressable
                  key={c}
                  onPress={() => toggleCuisine(c)}
                  className={`mr-2 rounded-full border px-4 py-2 ${active ? 'border-transparent' : 'border-gray-800 bg-gray-900'}`}
                  style={active ? { backgroundColor: colors.primaryMuted } : undefined}
                  accessibilityLabel={`Toggle ${c} preference`}
                  testID={`pref-cuisine-${c}`}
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
        </View>

        {/* Dietary restrictions */}
        <View className="mb-6">
          <Text className="mb-3 px-5 text-base font-semibold text-gray-50">
            Dietary Preferences
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
            style={{ flexGrow: 0 }}
          >
            {DIETARY_TAGS.map((t) => {
              const active = dietaryRestrictions.includes(t);
              return (
                <Pressable
                  key={t}
                  onPress={() => toggleDietary(t)}
                  className={`mr-2 rounded-full border px-4 py-2 ${active ? 'border-transparent' : 'border-gray-800 bg-gray-900'}`}
                  style={active ? { backgroundColor: colors.primaryMuted } : undefined}
                  accessibilityLabel={`Toggle ${t} restriction`}
                  testID={`pref-dietary-${t}`}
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

        {/* Settings rows */}
        <View className="mx-5 overflow-hidden rounded-2xl bg-gray-900">
          <SettingRow icon={Bell} label="Notifications" showChevron />
          <View className="mx-4 h-px bg-gray-800" />
          <SettingRow icon={Moon} label="Dark Mode" value="On" />
          <View className="mx-4 h-px bg-gray-800" />
          <SettingRow icon={Globe} label="Units" value="Metric" />
          <View className="mx-4 h-px bg-gray-800" />
          <SettingRow icon={Info} label="About Recipe Book" showChevron />
        </View>
      </ScrollView>
    </View>
  );
}

function StatItem({
  icon: IconComp,
  value,
  label,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
}) {
  return (
    <View className="flex-1 items-center">
      <IconComp size={18} color={colors.primary} />
      <Text className="mt-1.5 text-lg font-bold text-gray-50">{value}</Text>
      <Text className="mt-0.5 text-xs text-gray-400">{label}</Text>
    </View>
  );
}

function SettingRow({
  icon: IconComp,
  label,
  value,
  showChevron,
}: {
  icon: React.ElementType;
  label: string;
  value?: string;
  showChevron?: boolean;
}) {
  return (
    <Pressable
      className="flex-row items-center px-4 py-3.5"
      accessibilityLabel={label}
      testID={`setting-${label.toLowerCase().replace(/\s/g, '-')}`}
    >
      <IconComp size={18} color={colors.textSecondary} />
      <Text className="ml-3 flex-1 text-sm text-gray-200">{label}</Text>
      {value ? <Text className="mr-2 text-sm text-gray-500">{value}</Text> : null}
      {showChevron ? <ChevronRight size={16} color={colors.textMuted} /> : null}
    </Pressable>
  );
}
