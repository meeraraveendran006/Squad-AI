import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import API from '../../api/client';

export default function LoginScreen() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('volunteer');
  const [skills, setSkills] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);

  const handleSubmit = async () => {
    setErrorMessage('');
    if (!email || !password || (isSignUp && !name)) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const skillArray = skills
          ? skills.split(',').map((s) => s.trim()).filter(Boolean)
          : [];

        await API.post('/auth/register', {
          name: name.trim(),
          email: email.trim(),
          password,
          role,
          organizationName: role === 'ngo' ? name.trim() : '',
          skills: skillArray,
          location: { lat: 12.9716, lon: 77.5946 },
        });
      }

      const res = await login(email.trim(), password);
      if (!res.success) {
        setErrorMessage(res.message || 'Authentication failed.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage(err.response?.data?.message || 'Action failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.card}>
        
        {/* --- PLACEHOLDER: APP LOGO / HERO ILLUSTRATION --- */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&auto=format&fit=crop&q=60', // Replace with your image link
          }}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <Text style={styles.badge}>SQUADAI INITIATIVE</Text>
        <Text style={styles.title}>
          {isSignUp ? 'Join Our Mission' : 'Welcome Back'}
        </Text>
        <Text style={styles.subtitle}>
          Connecting communities and passionate volunteers seamlessly.
        </Text>

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

        {isSignUp && (
          <>
            <TextInput
              style={styles.input}
              placeholder={role === 'ngo' ? 'Organization Name' : 'Full Name'}
              placeholderTextColor="#8A9484"
              value={name}
              onChangeText={setName}
            />

            <View style={styles.roleContainer}>
              <TouchableOpacity
                style={[styles.roleBtn, role === 'volunteer' && styles.roleBtnActive]}
                onPress={() => setRole('volunteer')}
              >
                <Text style={[styles.roleText, role === 'volunteer' && styles.roleTextActive]}>
                  Volunteer
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.roleBtn, role === 'ngo' && styles.roleBtnActive]}
                onPress={() => setRole('ngo')}
              >
                <Text style={[styles.roleText, role === 'ngo' && styles.roleTextActive]}>
                  NGO Partner
                </Text>
              </TouchableOpacity>
            </View>

            {role === 'volunteer' && (
              <TextInput
                style={styles.input}
                placeholder="Skills (e.g. Teaching, Food Distribution, First Aid)"
                placeholderTextColor="#8A9484"
                value={skills}
                onChangeText={setSkills}
              />
            )}
          </>
        )}

        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#8A9484"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#8A9484"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>{isSignUp ? 'Get Involved' : 'Sign In'}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.switchBtn}
          onPress={() => {
            setErrorMessage('');
            setIsSignUp(!isSignUp);
          }}
        >
          <Text style={styles.switchText}>
            {isSignUp ? 'Already registered? Sign In' : "New to SquadAI? Create an account"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#FEFBEA',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#24532B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
  },
  heroImage: {
    width: '100%',
    height: 140,
    borderRadius: 16,
    marginBottom: 16,
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: '#D5EFE6',
    color: '#368A78',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#24532B',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#556052',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 4,
    lineHeight: 18,
  },
  errorText: {
    color: '#D9383A',
    backgroundColor: '#FDEDEC',
    borderRadius: 8,
    padding: 10,
    textAlign: 'center',
    marginBottom: 14,
    fontSize: 13,
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  roleBtn: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  roleBtnActive: {
    backgroundColor: '#FBE4EC',
    borderColor: '#F2A024',
  },
  roleText: {
    color: '#556052',
    fontWeight: '600',
    fontSize: 13,
  },
  roleTextActive: {
    color: '#24532B',
  },
  input: {
    backgroundColor: '#FAFAFA',
    color: '#24532B',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E8ECE4',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#F2A024',
    padding: 15,
    borderRadius: 24,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  switchBtn: {
    marginTop: 16,
    alignItems: 'center',
  },
  switchText: {
    color: '#24532B',
    fontWeight: '600',
    fontSize: 13,
  },
});