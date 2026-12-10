import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '@/constants/theme';
import type { Song } from '@/types/song';

type ProfileStatsProps = {
  /** The user's saved songs */
  songs: Song[];
  onPressSaved: () => void;
};

export function ProfileStats({ songs, onPressSaved }: ProfileStatsProps) {
  const { chordCount, topGenre } = useMemo(() => {
    const chords = new Set(songs.flatMap((song) => song.chords));

    const genreCounts = new Map<string, number>();
    for (const genre of songs.flatMap((song) => song.genres)) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    }
    let best: string | null = null;
    let bestCount = 0;
    for (const [genre, count] of genreCounts) {
      if (count > bestCount) {
        best = genre;
        bestCount = count;
      }
    }

    return { chordCount: chords.size, topGenre: best };
  }, [songs]);

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPressSaved}
        accessibilityRole="button"
        accessibilityLabel={`${songs.length} saved songs. Open saved songs`}
        style={({ pressed }) => [styles.tile, pressed && styles.tilePressed]}
      >
        <Text style={styles.value}>{songs.length}</Text>
        <Text style={styles.label}>SAVED</Text>
      </Pressable>

      <View style={styles.tile}>
        <Text style={styles.value}>{chordCount}</Text>
        <Text style={styles.label}>CHORDS</Text>
      </View>

      <View style={styles.tile}>
        <Text style={[styles.value, styles.genreValue]} numberOfLines={1} adjustsFontSizeToFit>
          {topGenre ?? '—'}
        </Text>
        <Text style={styles.label}>TOP GENRE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tile: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    gap: spacing.xs,
  },
  tilePressed: {
    backgroundColor: colors.surfaceRaised,
  },
  value: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.text,
  },
  genreValue: {
    fontSize: 20,
    lineHeight: 31,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: colors.textMuted,
  },
});
