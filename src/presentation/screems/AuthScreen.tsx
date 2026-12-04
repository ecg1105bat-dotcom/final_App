import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';
import { AuthUser } from '../../domain/entities/AuthUser';
import { colors } from '../theme/colors';

interface Props {
    currentUser: AuthUser | null;
    onSignIn: (email: string, password: string) => Promise<void>;
    onSignUp: (
        email: string,
        password: string,
        avatarUri?: string
    ) => Promise<{ requiresEmailConfirmation: boolean }>;
    onSignOut: () => Promise<void>;
    onBackToMenu?: () => void;
}

export const AuthScreen: React.FC<Props> = ({
    currentUser,
    onSignIn,
    onSignUp,
    onSignOut,
    onBackToMenu,
}) => {

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [avatarUri, setAvatarUri] = useState<string | undefined>(undefined);

    const [loading, setLoading] = useState(false);

    const pickAvatar = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert('Permiso requerido', 'Permite acceder a la galería para elegir tu foto.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });


        if (!result.canceled && result.assets.length > 0) {
            setAvatarUri(result.assets[0].uri);
        }
    };


    const handleSignInPress = async () => {
        try {
            setLoading(true);
            await onSignIn(email, password);
        } catch (err) {
            Alert.alert('Error en Sign In', err instanceof Error ? err.message : 'Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };


    const handleSignUpPress = async () => {
        try {
            setLoading(true);
            const res = await onSignUp(email, password, avatarUri);
            if (res.requiresEmailConfirmation) {
                Alert.alert(
                    'Cuenta creada',
                    'Revisa tu correo para confirmar la cuenta'
                );
            } else {

                Alert.alert('Cuenta creada', 'Tu usuario y foto de perfil se guardaron.');
            }
        } catch (err) {

            Alert.alert('Error en Sign Up', err instanceof Error ? err.message : 'Intenta de nuevo.');

        } finally {
            setLoading(false);
        }
    };

    const handleSignOutPress = async () => {
        try {
            setLoading(true);
            await onSignOut();
            setAvatarUri(undefined);
            setEmail('');
            setPassword('');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            {currentUser && onBackToMenu && (

                <TouchableOpacity onPress={onBackToMenu} style={styles.backBtn}>
                    <Text style={styles.back}>

                        Volver al menú

                    </Text>
                </TouchableOpacity>
            )}


            <Text style={styles.brand}>

                MONSTER DEPOT

            </Text>
            <Text style={styles.title}>

                {currentUser ? 'Mi cuenta' : 'Iniciar sesión'}

            </Text>
            <Text style={styles.sub}>

                {currentUser
                    ? 'Administra tu sesión activa en Supabase.'
                    : 'Inicia sesión o regístrate con tu foto de perfil para ver el catálogo.'}
            </Text>

            {currentUser ? (
                <View style={styles.sessionCard}>
                    <View style={styles.sessionRow}>

                        {currentUser.avatarUrl ? (
                            <Image source={{ uri: currentUser.avatarUrl }} style={styles.sessionAvatar} />
                        ) : (

                            <View style={styles.sessionAvatarPlaceholder}>
                                <Text style={styles.avatarInitial}>

                                    {currentUser.email.charAt(0).toUpperCase()}

                                </Text>
                            </View>
                        )}
                        <View style={{ flex: 1 }}>
                            <Text style={styles.sessionLabel}>

                                Sesión activa

                            </Text>
                            <Text style={styles.sessionEmail} numberOfLines={1}>
                                {currentUser.email}
                            </Text>

                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.outlineBtn}
                        disabled={loading}
                        onPress={handleSignOutPress}
                    >
                        <Text style={styles.outlineText}>

                            Cerrar sesión

                        </Text>
                    </TouchableOpacity>
                </View>

            ) : (
                <View style={styles.card}>
                    <Text style={styles.label}>

                        Foto de perfil (opcional en Sign Up)

                    </Text>
                    <View style={styles.avatarCenter}>

                        <TouchableOpacity style={styles.avatarCircle} onPress={pickAvatar}>
                            {avatarUri ? (
                                <Image source={{ uri: avatarUri }} style={styles.avatarImg} />
                            ) : (
                                <Text style={styles.avatarPlus}>

                                    +

                                </Text>
                            )}

                        </TouchableOpacity>
                        <TouchableOpacity onPress={pickAvatar}>
                            <Text style={styles.pickLink}>

                                {avatarUri ? 'Cambiar foto de perfil' : 'Elegir foto de galería'}
                            </Text>

                        </TouchableOpacity>
                    </View>


                    <Text style={styles.label}

                    >Correo electrónico *

                    </Text>
                    <TextInput
                        style={styles.input}
                        placeholder="usuario.prueba@correo.com"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                    />


                    <Text style={styles.label}>

                        Contraseña (mín. 6 caracteres) *

                    </Text>
                    <TextInput
                        style={styles.input}
                        placeholder="••••••••"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />


                    <View style={styles.btnRow}>
                        <TouchableOpacity
                            style={[styles.primaryBtn, loading && { opacity: 0.6 }]}
                            disabled={loading}
                            onPress={handleSignInPress}
                        >
                            <Text style={styles.primaryText}>

                                Sign In

                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.secondaryBtn, loading && { opacity: 0.6 }]}
                            disabled={loading}
                            onPress={handleSignUpPress}
                        >

                            <Text style={styles.secondaryText}>

                                Sign Up

                            </Text>
                        </TouchableOpacity>
                    </View>

                </View>
            )}

        </ScrollView>
    );
};

const topInset = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 12 : 18;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.cream
    },

    content: {
        paddingHorizontal: 18,
        paddingTop: topInset,
        paddingBottom: 95
    },

    backBtn: {
        marginBottom: 8
    },

    back: {
        color: colors.wine,
        fontWeight: '700',
        fontSize: 13
    },

    brand: {
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1.4,
        color: colors.wine,
        marginBottom: 4,
    },

    title: {
        fontSize: 25,
        fontWeight: '900',
        color: colors.ink
    },

    sub: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 4,
        marginBottom: 16
    },

    sessionCard: {
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: colors.line,
    },

    sessionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 14
    },

    sessionAvatar: {
        width: 54,
        height: 54,
        borderRadius: 27
    },

    sessionAvatarPlaceholder: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: colors.wine,
        alignItems: 'center',
        justifyContent: 'center',
    },

    avatarInitial: {
        color: colors.white,
        fontWeight: '900',
        fontSize: 20
    },

    sessionLabel: {
        fontSize: 11,
        color: colors.muted,
        fontWeight: '700'
    },

    sessionEmail: {
        fontSize: 14,
        color: colors.ink,
        fontWeight: '800',
        marginTop: 2
    },

    outlineBtn: {
        borderWidth: 1,
        borderColor: colors.wine,
        borderRadius: 10,
        paddingVertical: 11,
        alignItems: 'center',
    },

    outlineText: {
        color: colors.wine,
        fontWeight: '800',
        fontSize: 13
    },

    card: {
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#efe7e4',
    },

    label: {
        fontSize: 12,
        fontWeight: '700',
        color: colors.ink,
        marginTop: 10,
        marginBottom: 5
    },

    avatarCenter: {
        alignItems: 'center',
        marginVertical: 10
    },

    avatarCircle: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: colors.sand,
        borderWidth: 1.5,
        borderColor: colors.wine,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        marginBottom: 8,
    },

    avatarImg: {
        width: '100%',
        height: '100%'
    },

    avatarPlus: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.wine
    },

    pickLink: {
        color: colors.wine,
        fontWeight: '800',
        fontSize: 12
    },

    input: {
        backgroundColor: colors.cream,
        borderRadius: 12,
        paddingHorizontal: 13,
        paddingVertical: 11,
        borderWidth: 1,
        borderColor: colors.line,
        fontSize: 13,
        color: colors.ink,
    },

    btnRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 20
    },

    primaryBtn: {
        flex: 1,
        backgroundColor: colors.wine,
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: 'center',
    },

    primaryText: {
        color: colors.white,
        fontWeight: '800',
        fontSize: 13
    },

    secondaryBtn: {
        flex: 1,
        backgroundColor: colors.sand,
        borderWidth: 1,
        borderColor: colors.wine,
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: 'center',
    },

    secondaryText: {
        color: colors.wine,
        fontWeight: '800',
        fontSize: 13
    },

});