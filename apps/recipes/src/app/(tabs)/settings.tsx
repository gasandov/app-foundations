import { Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';
import { useValue } from '@/store/hooks';
import { useAppStore } from '@/store/store-provider';

type SettingSwitchProps = Readonly<{
  label: string;
  valueId: 'showBreakfast' | 'showDinner';
}>;

/** A labeled on/off setting saved in the store. */
function SettingSwitch({ label, valueId }: SettingSwitchProps) {
  const store = useAppStore();
  const value = useValue(valueId);
  return (
    <HStack space="md" className="min-h-11 items-center justify-between">
      <Text className="flex-1">{label}</Text>
      <Switch
        value={value}
        onValueChange={(next) => {
          store.setValue(valueId, next);
        }}
        accessibilityLabel={label}
      />
    </HStack>
  );
}

export default function SettingsScreen() {
  const strings = es.settings;
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <VStack space="lg" className="w-full max-w-2xl self-center p-6">
        <Heading size="2xl">{strings.title}</Heading>
        <VStack space="sm">
          <Heading size="lg">{strings.menuSection}</Heading>
          <Text className="text-muted-foreground">{strings.menuHint}</Text>
          <SettingSwitch label={strings.showBreakfast} valueId="showBreakfast" />
          <SettingSwitch label={strings.showDinner} valueId="showDinner" />
        </VStack>
      </VStack>
    </SafeAreaView>
  );
}
