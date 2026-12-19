import React, { forwardRef, memo } from 'react';
import { headingStyle } from './styles';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
type IHeadingProps = Readonly<
  VariantProps<typeof headingStyle> &
    React.ComponentPropsWithoutRef<'h1'> & {
      as?: React.ElementType;
    }
>;

function headingTag(size: IHeadingProps['size']): 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' {
  switch (size) {
    case '5xl':
    case '4xl':
    case '3xl':
      return 'h1';
    case '2xl':
      return 'h2';
    case 'xl':
      return 'h3';
    case 'md':
      return 'h5';
    case 'sm':
    case 'xs':
      return 'h6';
    default:
      return 'h4';
  }
}

const MappedHeading = memo(
  forwardRef<HTMLHeadingElement, IHeadingProps>(function MappedHeading(
    {
      size,
      className,
      isTruncated,
      bold,
      underline,
      strikeThrough,
      sub,
      italic,
      highlight,
      ...props
    },
    ref,
  ) {
    const Tag = headingTag(size);
    return (
      <Tag
        className={headingStyle({
          size,
          isTruncated,
          bold,
          underline,
          strikeThrough,
          sub,
          italic,
          highlight,
          class: className,
        })}
        {...props}
        ref={ref}
      />
    );
  }),
);

const Heading = memo(
  forwardRef<HTMLHeadingElement, IHeadingProps>(function Heading(
    { className, size = 'lg', as: AsComp, ...props },
    ref,
  ) {
    const { isTruncated, bold, underline, strikeThrough, sub, italic, highlight } = props;

    if (AsComp) {
      return (
        <AsComp
          className={headingStyle({
            size,
            isTruncated,
            bold,
            underline,
            strikeThrough,
            sub,
            italic,
            highlight,
            class: className,
          })}
          {...props}
          ref={ref}
        />
      );
    }

    return <MappedHeading className={className} size={size} ref={ref} {...props} />;
  }),
);

Heading.displayName = 'Heading';

export { Heading };
