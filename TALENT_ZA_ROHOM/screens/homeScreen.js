import { useContext, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View } from 'react-native';
import Button from '../components/button';
import { AuthContext } from '../store/authContext';
import { nacitajProfil } from '../utils/database';
import { prelozChybu } from '../utils/firebaseErrors';
import { styles } from '../utils/colors';

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);
  const [profil, setProfil] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    nacitajProfil(user.uid, user.token)
      .then(setProfil)
      .catch((loadError) => setError(prelozChybu(loadError.message)));
  }, [user]);

  return (
    <ScrollView
      style={styles.homeScreen}
      contentContainerStyle={styles.homeContent}
    >
      <StatusBar style="auto" />
      <View>
        <Text style={styles.homeGreeting}>
          Ahoj, {profil?.meno ?? '…'}
        </Text>
        <Text style={styles.homeName}>Vitaj v TALENT ZA ROHOM</Text>
        <Text style={styles.profileEmail}>{user.email}</Text>

        {error ? <Text style={styles.authError}>{error}</Text> : null}
        {profil ? (
          <View style={styles.profileCard}>
            <Text style={styles.profileLabel}>Mesto alebo obec</Text>
            <Text style={styles.profileValue}>{profil.adresa || '—'}</Text>
            <Text style={styles.profileLabel}>Záujem</Text>
            <Text style={styles.profileValue}>{profil.zaujem || '—'}</Text>
          </View>
        ) : null}

        <View style={styles.homeFeatureCard}>
          <Text style={styles.homeFeatureEyebrow}>VYBER SI</Text>
          <Text style={styles.homeFeatureTitle}>
            Hudba je bližšie,{"\n"}než si myslíš.
          </Text>
          <Text style={styles.homeFeatureDescription}>
            Objav talenty a ľudí vo svojom okolí.
          </Text>
        </View>

        <Text style={styles.homeSectionTitle}>Kam chceš ísť?</Text>
        <View style={styles.homeTileRow}>
          <View style={styles.homeTile}>
            <Text style={styles.homeTileTitle}>Talenty</Text>
            <Text style={styles.homeTileDescription}>
              Objav ľudí so svojimi záujmami
            </Text>
          </View>
          <View style={styles.homeTile}>
            <Text style={styles.homeTileTitle}>Skupiny</Text>
            <Text style={styles.homeTileDescription}>
              Tvor kapely a projekty
            </Text>
          </View>
        </View>
        <View style={styles.homeTileRow}>
          <View style={styles.homeTile}>
            <Text style={styles.homeTileTitle}>Kalendár</Text>
            <Text style={styles.homeTileDescription}>
              Sleduj spoločné termíny
            </Text>
          </View>
          <View style={styles.homeTile}>
            <Text style={styles.homeTileTitle}>Profil</Text>
            <Text style={styles.homeTileDescription}>
              Ukáž, čo ťa baví
            </Text>
          </View>
        </View>
        <Button onPress={logout} style={styles.logoutButton}>
          Odhlásiť sa
        </Button>
      </View>
    </ScrollView>
  );
}
