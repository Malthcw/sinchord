import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing } from '@/constants/theme';
import type { User } from '@/context/auth';

type ProfileIdentityCardProps = {
  user: User | null;
  onSave: (updates: { name: string; email: string }) => void;
};

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function getInitials(user: User | null): string {
  const name = user?.name.trim() ?? '';
  if (name) {
    const parts = name.split(/\s+/);
    const first = parts[0]?.[0] ?? '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
  }
  return user?.email.trim()[0]?.toUpperCase() ?? '';
}

export function ProfileIdentityCard({ user, onSave }: ProfileIdentityCardProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const initials = getInitials(user);
  const hasName = Boolean(user?.name.trim());

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const emailInvalid = trimmedEmail.length > 0 && !EMAIL_PATTERN.test(trimmedEmail);
  const unchanged =
    trimmedName === (user?.name ?? '').trim() && trimmedEmail === (user?.email ?? '').trim();
  const canSave = !emailInvalid && !unchanged;

  const startEditing = () => {
    setName(user?.name ?? '');
    setEmail(user?.email ?? '');
    setEditing(true);
  };

  const save = () => {
    if (!canSave) return;
    onSave({ name: trimmedName, email: trimmedEmail });
    setEditing(false);
  };

  return (
    <View style={styles.card}>
      <View style={styles.identityRow}>
        <View style={styles.avatar}>
          {initials ? (
            <Text style={styles.initials}>{initials}</Text>
          ) : (
            <Ionicons name="person" size={26} color={colors.accent} />
          )}
        </View>

        <View style={styles.identityText}>
          <Text style={styles.name} numberOfLines={1}>
            {hasName ? user?.name : 'Add your name'}
          </Text>
          <Text style={styles.email} numberOfLines={1}>
            {user?.email || (hasName ? 'No email added' : 'So we can greet you properly')}
          </Text>
        </View>

        {!editing && (
          <Pressable
            onPress={startEditing}
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
            hitSlop={8}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
          >
            <Ionicons name="create-outline" size={20} color={colors.text} />
          </Pressable>
        )}
      </View>

      {editing && (
        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.label}>NAME</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              autoFocus
              returnKeyType="next"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>EMAIL</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, emailInvalid && styles.inputError]}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={save}
            />
            {emailInvalid && <Text style={styles.errorText}>Enter a valid email address.</Text>}
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={() => setEditing(false)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.iconButtonPressed]}
            >
              <Text style={styles.secondaryLabel}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={save}
              disabled={!canSave}
              accessibilityRole="button"
              accessibilityState={{ disabled: !canSave }}
              style={({ pressed }) => [
                styles.primaryButton,
                !canSave && styles.primaryDisabled,
                pressed && styles.primaryPressed,
              ]}
            >
              <Text style={styles.primaryLabel}>Save</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: 'rgba(233, 163, 60, 0.35)',
  },
  initials: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.accent,
  },
  identityText: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.text,
  },
  email: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMuted,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceRaised,
  },
  iconButtonPressed: {
    opacity: 0.7,
  },
  form: {
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  field: {
    gap: spacing.sm,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: colors.textMuted,
  },
  input: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  inputError: {
    borderColor: '#E5675C',
  },
  errorText: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: '#E5675C',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  secondaryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryLabel: {
    fontFamily: fonts.body,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  primaryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: colors.accent,
  },
  primaryDisabled: {
    opacity: 0.4,
  },
  primaryPressed: {
    opacity: 0.85,
  },
  primaryLabel: {
    fontFamily: fonts.body,
    fontSize: 15,
    fontWeight: '600',
    color: colors.background,
  },
});
