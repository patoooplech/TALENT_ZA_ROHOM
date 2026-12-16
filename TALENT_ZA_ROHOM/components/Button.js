import { useNavigation } from '@react-navigation/native';
import { Pressable, Text } from 'react-native';
import { styles } from '../utils/colors';

export default function Button({
  children,
  onPress,
  screen,
  style,
  textStyle,
  disabled = false,
}) {
  const navigation = useNavigation();
  const handlePress =
    onPress ?? (screen ? () => navigation.navigate(screen) : undefined);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.authSubmitButton,
        pressed && !disabled && styles.authSubmitButtonPressed,
        disabled && styles.authSubmitButtonDisabled,
        style,
      ]}
    >
      <Text style={[styles.authSubmitLabel, textStyle]}>
        {children}
      </Text>
    </Pressable>
  );
}
