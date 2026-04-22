import React from 'react';

import { Pressable, type PressableProps, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Palette } from '@/src/ui/palette';

type Props = PressableProps & {
  title: string;
  icon?: Parameters<typeof IconSymbol>[0]['name'];
  variant?: 'primary' | 'danger';
};

export function PrimaryButton({ title, icon, variant = 'primary', style, ...props }: Props) {
  const isDanger = variant === 'danger';

  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        {
          paddingVertical: 14,
          paddingHorizontal: 14,
          borderRadius: 14,
          borderWidth: 1,
          borderColor: isDanger ? `${Palette.red}55` : `${Palette.green}55`,
          backgroundColor: isDanger ? Palette.redSoft : Palette.greenSoft,
          opacity: pressed ? 0.86 : 1,
        },
        style as any,
      ]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
        {icon ? (
          <IconSymbol name={icon as any} size={20} color={isDanger ? Palette.red : Palette.green} />
        ) : null}
        <ThemedText type="defaultSemiBold">{title}</ThemedText>
      </View>
    </Pressable>
  );
}

