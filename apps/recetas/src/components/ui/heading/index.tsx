import React, { forwardRef, memo } from 'react';
import {
  H1 as H1Base,
  H2 as H2Base,
  H3 as H3Base,
  H4 as H4Base,
  H5 as H5Base,
  H6 as H6Base,
} from '@expo/html-elements';
import { headingStyle } from './styles';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { withUniwind } from 'uniwind';

type IHeadingProps = Readonly<
  VariantProps<typeof headingStyle> &
    React.ComponentPropsWithoutRef<typeof H1Base> & {
      as?: React.ElementType;
    }
>;

const H1 = withUniwind(H1Base);
const H2 = withUniwind(H2Base);
const H3 = withUniwind(H3Base);
const H4 = withUniwind(H4Base);
const H5 = withUniwind(H5Base);
const H6 = withUniwind(H6Base);

function headingTag(size: IHeadingProps['size']) {
  switch (size) {
    case '5xl':
    case '4xl':
    case '3xl':
      return H1;
    case '2xl':
      return H2;
    case 'xl':
      return H3;
    case 'md':
      return H5;
    case 'sm':
    case 'xs':
      return H6;
    default:
      return H4;
  }
}

const MappedHeading = memo(
  forwardRef<React.ComponentRef<typeof H1>, IHeadingProps>(function MappedHeading(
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
        // @ts-expect-error -- @expo/html-elements types the heading ref as a union TypeScript
        // can't assign; the ref works at runtime. Was repeated in every switch case before.
        ref={ref}
      />
    );
  }),
);

const Heading = memo(
  forwardRef<React.ComponentRef<typeof H1>, IHeadingProps>(function Heading(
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
        />
      );
    }

    return <MappedHeading className={className} size={size} ref={ref} {...props} />;
  }),
);

Heading.displayName = 'Heading';

export { Heading };
