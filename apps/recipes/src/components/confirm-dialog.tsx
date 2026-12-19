import { Modal, Pressable as NativePressable, View } from 'react-native';

import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type ConfirmDialogProps = Readonly<{
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  /** Shows the confirm button in the destructive style, for deletes. */
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}>;

/**
 * An in-app confirmation, drawn by the app on every platform (no browser
 * `confirm()` on web). Tapping outside the card or the back button cancels.
 */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View className="flex-1 items-center justify-center p-6">
        {/* Hidden from screen readers: the Cancel button and the back gesture already cancel. */}
        <NativePressable
          className="absolute inset-0 bg-black/50"
          accessible={false}
          importantForAccessibility="no"
          aria-hidden
          onPress={onCancel}
        />
        <VStack
          space="md"
          className="w-full max-w-sm rounded-lg bg-background p-6"
          role="alertdialog"
          aria-modal
          aria-label={title}
          accessibilityViewIsModal
        >
          <Heading size="lg" accessibilityRole="header">
            {title}
          </Heading>
          <Text>{message}</Text>
          <HStack space="md" className="justify-end">
            <Button variant="outline" className="min-h-11" onPress={onCancel}>
              <ButtonText>{cancelLabel}</ButtonText>
            </Button>
            <Button
              variant={destructive ? 'destructive' : 'default'}
              className="min-h-11"
              onPress={onConfirm}
            >
              <ButtonText>{confirmLabel}</ButtonText>
            </Button>
          </HStack>
        </VStack>
      </View>
    </Modal>
  );
}
