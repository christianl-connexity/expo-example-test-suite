import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { login, validateCredentials } from '@/lib/auth';
import { useAuth } from '@/lib/auth-context';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const textColor = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'icon');
  const tintColor = useThemeColor({}, 'tint');
  const buttonLabelColor = useThemeColor({}, 'background');

  const handleSubmit = async () => {
    setError(null);

    const validationError = validateCredentials(username, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    const result = await login(username, password);
    setSubmitting(false);

    if (result.success) {
      signIn(result.user);
    } else {
      setError(result.error);
    }
  };

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.title}>
              Sign in
            </ThemedText>

            <ThemedText style={styles.label}>Username</ThemedText>
            <TextInput
              testID="username-input"
              style={[styles.input, { color: textColor, borderColor }]}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!submitting}
            />

            <ThemedText style={styles.label}>Password</ThemedText>
            <TextInput
              testID="password-input"
              style={[styles.input, { color: textColor, borderColor }]}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!submitting}
            />

            {error ? <ThemedText style={styles.error}>{error}</ThemedText> : null}

            <Pressable
              testID="login-button"
              style={[styles.button, { backgroundColor: tintColor }, submitting && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={submitting}>
              {submitting ? (
                <ActivityIndicator color={buttonLabelColor} />
              ) : (
                <ThemedText style={[styles.buttonText, { color: buttonLabelColor }]}>Sign in</ThemedText>
              )}
            </Pressable>

            <ThemedText style={[styles.hint, { color: borderColor }]}>
              Use admin / password123
            </ThemedText>
          </ThemedView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  title: {
    marginBottom: 24,
  },
  label: {
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  error: {
    marginTop: 8,
    color: '#dc2626',
  },
  button: {
    marginTop: 16,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontWeight: '600',
  },
  hint: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 14,
  },
});
