import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { ProfileIdentityCard } from '@/components/ProfileIdentityCard';
import { ProfileStats } from '@/components/ProfileStats';
import { Screen } from '@/components/Screen';
import { SettingsGroup, SettingsRow } from '@/components/SettingsGroup';
import { colors, fonts, spacing } from '@/constants/theme';
import { useAuth } from '@/context/auth';
import { useSavedSongs } from '@/context/savedSongs';
import { useSongs } from '@/context/songs';

const appVersion = Constants.expoConfig?.version ?? '1.0.0';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, updateProfile, signOut } = useAuth();
  const { savedIds } = useSavedSongs();
  const { songs: allSongs } = useSongs();

  const savedSongs = useMemo(
    () => allSongs.filter((song) => savedIds.has(song.id)),
    [allSongs, savedIds]
  );

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Profile</Text>

        <ProfileIdentityCard user={user} onSave={updateProfile} />

        <ProfileStats songs={savedSongs} onPressSaved={() => router.push('/saved')} />

        <SettingsGroup title="APP">
          <SettingsRow icon="information-circle-outline" label="About Sinchord" detail={`Version ${appVersion}`} />
          {user ? <SettingsRow icon="log-out-outline" label="Sign out" onPress={signOut} /> : null}
        </SettingsGroup>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.text,
  },
});
