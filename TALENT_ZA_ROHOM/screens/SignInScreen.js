import { useContext, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Button from '../components/Button';
import TextInputField from '../components/TextInputField';
import { login } from '../utils/auth';
import { prelozChybu } from '../utils/firebaseErrors';
import { colors, styles } from '../utils/colors';
import { AuthContext } from '../store/authContext';

export default function SignInScreen() {
  const { authenticate } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignIn() {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail.includes('@') || !password) {
      setError('Zadaj platný e-mail a heslo.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const data = await login(normalizedEmail, password);
      authenticate(data);
    } catch (signInError) {
      setError(prelozChybu(signInError.message));
      setIsSubmitting(false);
    }
  }

  return (
    <ScrollView
      style={styles.authScreen}
      contentContainerStyle={styles.signInPage}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.authHero}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkSymbol}>Ⅱ</Text>
          <View>
            <Text style={styles.brandName}>TALENT</Text>
            <Text style={styles.brandSubtitle}>ZA ROHOM</Text>
          </View>
        </View>
        <Text style={styles.heroSoundwave}>▏▎▍▆▃▅▂</Text>
        <Text style={styles.heroTitle}>Nájdi svojich ľudí.{"\n"}Tvor spolu.</Text>
        <Text style={styles.heroDescription}>
          Hudobníci a talenty v tvojom okolí.
        </Text>
      </View>

      <View style={styles.signInCard}>
        <Text style={styles.authTitle}>Vitaj späť</Text>
        <Text style={styles.authSubtitle}>Prihlás sa do svojho účtu</Text>

        <View style={styles.signInForm}>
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
            placeholder="••••••••"
            placeholderTextColor={colors.placeholder}
            secureTextEntry
            autoComplete="password"
            value={password}
            onChangeText={setPassword}
          />
          {error ? <Text style={styles.authError}>{error}</Text> : null}
          <Text style={styles.forgotPassword}>Zabudol/a si heslo?</Text>
          <Button onPress={handleSignIn} disabled={isSubmitting}>
            {isSubmitting ? 'Prihlasujem…' : 'Prihlásiť sa'}
          </Button>
        </View>

        <View style={styles.authFooter}>
          <Text style={styles.authFooterText}>Ešte nemáš účet?</Text>
          <Button
            screen="SignUp"
            style={styles.textButton}
            textStyle={styles.textButtonLabel}
          >
            Vytvoriť účet
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}