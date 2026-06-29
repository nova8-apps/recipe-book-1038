import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors } from '@/lib/theme';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <View className="mb-3 flex-row items-center justify-between px-5">
      <Text className="text-lg font-bold text-gray-50">{title}</Text>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          className="flex-row items-center"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          accessibilityLabel={actionLabel}
          testID={`section-action-${title.toLowerCase().replace(/\s/g, '-')}`}
        >
          <Text className="mr-0.5 text-sm font-medium" style={{ color: colors.primary }}>
            {actionLabel}
          </Text>
          <ChevronRight size={16} color={colors.primary} />
        </Pressable>
      ) : null}
    </View>
  );
}
