import { useContext, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from '../components/Button';
import TextInputField from '../components/TextInputField';
import { colors, styles } from '../utils/colors';
import { createUser } from '../utils/auth';
import { ulozProfil } from '../utils/database';
import { prelozChybu } from '../utils/firebaseErrors';
import { AuthContext } from '../store/authContext';

export default function SignUpScreen() {
  const navigation = useNavigation();
  const { authenticate } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [interest, setInterest] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignUp() {
    const normalizedEmail = email.trim().toLowerCase();
    if (!name.trim() || !normalizedEmail.includes('@') || password.length < 6) {
      setError('Zadaj meno, platný e-mail a heslo aspoň 6 znakov.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const data = await createUser(normalizedEmail, password);
      await ulozProfil(data.localId, data.idToken, {
        meno: name.trim(),
        email: normalizedEmail,
        adresa: address.trim(),
        zaujem: interest.trim(),
        vytvorene: new Date().toISOString(),
      });
      authenticate(data);
    } catch (signUpError) {
      setError(prelozChybu(signUpError.message));
      setIsSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={styles.authScreen}
      contentContainerStyle={styles.signUpPage}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.authHeader}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Späť"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonLabel}>‹</Text>
        </Pressable>
        <Text style={styles.authHeaderTitle}>Vytvoriť účet</Text>
        <View style={styles.backButtonPlaceholder} />
      </View>

      <View style={styles.signUpForm}>
        <TextInputField
          label="Meno"
          placeholder="Ako sa voláš?"
          placeholderTextColor={colors.placeholder}
          autoCapitalize="words"
          autoComplete="name"
          value={name}
          onChangeText={setName}
        />
        <TextInputField
          label="Email"
          placeholder="meno@email.sk"
          placeholderTextColor={colors.placeholder}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInputField
          label="Heslo"
          placeholder="Minimálne 6 znakov"
          placeholderTextColor={colors.placeholder}
          secureTextEntry
          autoComplete="new-password"
          value={password}
          onChangeText={setPassword}
        />
        <TextInputField
          label="Adresa"
          placeholder="Mesto alebo obec"
          placeholderTextColor={colors.placeholder}
          autoComplete="address-level2"
          value={address}
          onChangeText={setAddress}
        />
        <TextInputField
          label="Záujem"
          placeholder="Čomu sa venuješ?"
          placeholderTextColor={colors.placeholder}
          value={interest}
          onChangeText={setInterest}
        />
        {error ? <Text style={styles.authError}>{error}</Text> : null}
        <Button
          onPress={handleSignUp}
          disabled={isSubmitting}
          style={styles.signUpSubmitButton}
        >
          {isSubmitting ? 'Vytváram účet…' : 'Vytvoriť účet'}
        </Button>
        <Text style={styles.registrationNote}>
          Registráciou súhlasíš s podmienkami používania.
        </Text>
      </View>
    </ScrollView>
  );
}
