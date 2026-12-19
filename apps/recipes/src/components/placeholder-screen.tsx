import { SafeAreaView } from 'react-native-safe-area-context';

import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type PlaceholderScreenProps = {
  readonly title: string;
  readonly message: string;
};

/** Temporary screen body used until each tab gets its real content. */
export function PlaceholderScreen({ title, message }: PlaceholderScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <VStack space="md" className="p-6">
        <Heading size="2xl" accessibilityRole="header">
          {title}
        </Heading>
        <Text className="text-muted-foreground">{message}</Text>
      </VStack>
    </SafeAreaView>
  );
}
