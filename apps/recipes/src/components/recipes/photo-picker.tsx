import {
  launchCameraAsync,
  launchImageLibraryAsync,
  requestCameraPermissionsAsync,
  type ImagePickerOptions,
} from 'expo-image-picker';
import { useState } from 'react';
import { Platform } from 'react-native';

import { FieldError } from '@/components/recipes/form-field';
import { RecipePhoto } from '@/components/recipes/recipe-photo';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { es } from '@/i18n/es';

type PhotoPickerProps = Readonly<{
  /** The photo to show, or '' for none. */
  uri: string;
  onChange: (uri: string) => void;
}>;

// Full quality: the photo is compressed once, when it is kept (see keepPhoto).
const PICKER_OPTIONS: ImagePickerOptions = { mediaTypes: 'images', quality: 1 };

// On web the file chooser already offers the camera on phones, and desktops
// have none, so a separate take-photo button would do the same thing.
const CAN_TAKE_PHOTO = Platform.OS !== 'web';

/** The recipe form's photo: preview, take or choose a photo, or remove it. */
export function PhotoPicker({ uri, onChange }: PhotoPickerProps) {
  const [pickerError, setPickerError] = useState<string | undefined>();
  const form = es.recipeForm;

  async function pick(launch: typeof launchImageLibraryAsync) {
    setPickerError(undefined);
    try {
      const result = await launch(PICKER_OPTIONS);
      const asset = result.canceled ? undefined : result.assets[0];
      if (asset !== undefined) {
        onChange(asset.uri);
      }
    } catch {
      setPickerError(form.photoFailed);
    }
  }

  async function takePhoto() {
    setPickerError(undefined);
    try {
      const permission = await requestCameraPermissionsAsync();
      if (permission.granted) {
        await pick(launchCameraAsync);
      } else {
        setPickerError(form.cameraDenied);
      }
    } catch {
      setPickerError(form.photoFailed);
    }
  }

  const hasPhoto = uri !== '';

  return (
    <VStack space="md">
      <Heading size="lg" accessibilityRole="header">
        {form.photo}
      </Heading>
      <RecipePhoto uri={uri} label={form.photoPreview} />
      <HStack space="md" className="flex-wrap">
        {CAN_TAKE_PHOTO ? (
          <Button variant="outline" className="min-h-11" onPress={() => void takePhoto()}>
            <ButtonText>{form.takePhoto}</ButtonText>
          </Button>
        ) : null}
        <Button
          variant="outline"
          className="min-h-11"
          onPress={() => void pick(launchImageLibraryAsync)}
        >
          <ButtonText>{hasPhoto ? form.changePhoto : form.choosePhoto}</ButtonText>
        </Button>
        {hasPhoto ? (
          <Button
            variant="ghost"
            className="min-h-11"
            onPress={() => {
              setPickerError(undefined);
              onChange('');
            }}
          >
            <ButtonText>{form.removePhoto}</ButtonText>
          </Button>
        ) : null}
      </HStack>
      <FieldError message={pickerError} />
    </VStack>
  );
}
