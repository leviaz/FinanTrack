import React from 'react';

import { View, type ViewProps } from 'react-native';

import { Palette } from '@/src/ui/palette';

export function Card({ style, ...props }: ViewProps) {
  return (
    <View
      style={[
        {
          backgroundColor: Palette.card,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: Palette.border,
          padding: 14,
        },
        style,
      ]}
      {...props}
    />
  );
}

