import React from 'react';

import { TextInput, type TextInputProps, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Palette } from '@/src/ui/palette';

type Props = TextInputProps & {
  label: string;
  hint?: string;
};

export function TextField({ label, hint, style, ...props }: Props) {
  return (
    <View style={{ gap: 8 }}>
      <ThemedText type="defaultSemiBold">{label}</ThemedText>
      <TextInput
        placeholderTextColor={Palette.mutedText}
        style={[
          {
            borderWidth: 1,
            borderColor: Palette.border,
            borderRadius: 14,
            paddingHorizontal: 12,
            paddingVertical: 12,
            fontSize: 16,
            color: '#111',
            backgroundColor: '#FFFFFF',
          },
          style,
        ]}
        {...props}
      />
      {hint ? <ThemedText style={{ color: Palette.mutedText }}>{hint}</ThemedText> : null}
    </View>
  );
}

