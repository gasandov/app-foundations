import React from 'react';

import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { Text as RNText } from 'react-native';
import { textStyle } from './styles';

type ITextProps = Readonly<React.ComponentProps<typeof RNText> & VariantProps<typeof textStyle>>;

const Text = React.forwardRef<React.ComponentRef<typeof RNText>, ITextProps>(function Text(
  {
    className,
    isTruncated,
    bold,
    underline,
    strikeThrough,
    size = 'md',
    sub,
    italic,
    highlight,
    ...props
  },
  ref,
) {
  return (
    <RNText
      className={textStyle({
        isTruncated: isTruncated,
        bold: bold,
        underline: underline,
        strikeThrough: strikeThrough,
        size,
        sub: sub,
        italic: italic,
        highlight: highlight,
        class: className,
      })}
      {...props}
      ref={ref}
    />
  );
});

Text.displayName = 'Text';

export { Text };
