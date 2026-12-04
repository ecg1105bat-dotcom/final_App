import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';
import { MonsterCategory } from '../../domain/entities/MonsterCan';
import { NewMonsterCanInput } from '../../domain/usecases/AddMonsterCanUseCase';
import { colors } from '../theme/colors';

interface Props {
    onSubmit: (input: NewMonsterCanInput) => Promise<void>;
    onCancel: () => void;
}

const PICK_CATEGORIES: MonsterCategory[] = ['Clásicas', 'Ultra', 'Frutales', 'Bebidas'];

export const AddCanScreen: React.FC<Props> = ({ onSubmit, onCancel }) => {

    const [name, setName] = useState('');

    const [flavor, setFlavor] = useState('');

    const [volumeMl, setVolumeMl] = useState('473');

    const [price, setPrice] = useState('');

    const [category, setCategory] = useState<MonsterCategory>('Frutales');

    const [imageUri, setImageUri] = useState<string | undefined>(undefined);

    const [saving, setSaving] = useState(false);

    const handlePickImage = async () => {

        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                'Permiso necesario',
                'Activa el acceso a tu galería para seleccionar la imagen de la lata.'
            );

            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,

        });

        if (!result.canceled && result.assets.length > 0) {
            setImageUri(result.assets[0].uri);

        }

    };

    const handleSave = async () => {
        try {
            setSaving(true);
            await onSubmit({
                name,
                flavor,
                volumeMl: Number(volumeMl),
                price: Number(price),
                category,
                available: true,
                badgeEmoji: category === 'Ultra' ? '🤍' : category === 'Clásicas' ? '💚' : '⚡',
                imageUri,
            });

            Alert.alert('Listo', 'La lata se agregó al catálogo.');
            onCancel();

        } catch (err) {

            const msg = err instanceof Error ? err.message : 'No se pudo guardar la lata.';
            Alert.alert('Revisa los datos', msg);

        } finally {

            setSaving(false);
        }
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>

            <TouchableOpacity onPress={onCancel}>
                <Text style={styles.back}>

                    Volver al menú

                </Text>

            </TouchableOpacity>

            <Text style={styles.title}>

                Registrar nueva lata

            </Text>

            <Text style={styles.sub}>

                Agrega una presentación de Monster al catálogo

            </Text>

            <Text style={styles.label}>

                Imagen de la lata 

            </Text>


            <TouchableOpacity style={styles.imagePickerBox} onPress={handlePickImage}>
                {imageUri ? (

                    <Image source={{ uri: imageUri }} style={styles.previewImg} resizeMode="cover" />
                ) : (

                    <View style={styles.placeholderBox}>
                        <Text style={styles.placeholderIcon}>

                            +

                        </Text>
                        <Text style={styles.placeholderText}>

                            Toca para elegir foto

                        </Text>
                    </View>
                )}

            </TouchableOpacity>

            {imageUri && (

                <TouchableOpacity onPress={() => setImageUri(undefined)} style={styles.removeImgBtn}>

                    <Text style={styles.removeImgText}>

                        Quitar imagen seleccionada

                    </Text>

                </TouchableOpacity>
            )}

            <Text style={styles.label}>

                Nombre *

            </Text>

            <TextInput
                style={styles.input}
                placeholder="Ej. Monster Pacific Punch"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>

                Sabor o variedad *

            </Text>

            <TextInput
                style={styles.input}
                placeholder="Ej. Cereza, manzana y cítricos"
                value={flavor}
                onChangeText={setFlavor}
            />

            <Text style={styles.label}>

                Contenido (ml) *

            </Text>

            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={volumeMl}
                onChangeText={setVolumeMl}
            />

            <Text style={styles.label}>

                Precio (MXN) *

            </Text>

            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="45"
                value={price}
                onChangeText={setPrice}
            />

            <Text style={styles.label}>

                Categoría

            </Text>

            <View style={styles.catRow}>
                {PICK_CATEGORIES.map((item) => {

                    const active = item === category;

                    return (
                        <TouchableOpacity
                            key={item}
                            onPress={() => setCategory(item)}
                            style={[styles.catChip, active && styles.catChipActive]}
                        >
                            <Text style={[styles.catText, active && styles.catTextActive]}>
                                
                                {item}
                                
                                </Text>
                        </TouchableOpacity>

                    );
                })}

            </View>


            <TouchableOpacity
                style={[styles.primaryBtn, saving && { opacity: 0.6 }]}
                disabled={saving}
                onPress={handleSave}
            >
                <Text style={styles.primaryText}>
                    {saving ? 'Guardando...' : 'Guardar en catálogo'}
                </Text>

            </TouchableOpacity>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor:'black'
    },

    content: {
        padding: 18,
        paddingBottom: 95
    },

    back: {
        color: '#bcbec2',
        fontWeight: '700',
        fontSize: 13
    },

    title: {
        fontSize: 23,
        fontWeight: '900',
        color: '#95D600',
        marginTop: 10
    },

    sub: {
        fontSize: 12,
        color: '#bcbec2',
        marginTop: 3,
        marginBottom: 14
    },

    label: {
        fontSize: 12,
        fontWeight: '700',
        color: 'white',
        marginTop: 10,
        marginBottom: 5
    },

    imagePickerBox: {
        height: 155,
        borderRadius: 16,
        backgroundColor: 'white',
        borderWidth: 3,
        borderStyle: 'dashed',
        borderColor: '#95D600',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },

    previewImg: {
        width: '100%',
        height: '100%'
    },

    placeholderBox: {
        alignItems: 'center',
        padding: 14,
        borderColor: '#95D600'
    },

    placeholderIcon: {
        fontSize: 32,
        marginBottom: 6,
        color: '#42a008'
    },

    placeholderText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#42a008'
    },

    removeImgBtn: {
        alignSelf: 'flex-end',
        marginTop: 6
    },

    removeImgText: {
        fontSize: 13, 
        color: '#95D600',
        fontWeight: '700'
    },

    input: {
        backgroundColor: 'white',
        borderRadius: 12,
        paddingHorizontal: 13,
        paddingVertical: 11,
        borderWidth: 2,
        borderColor:'#95D600',
        fontSize: 13,
        color: colors.ink,
    },

    catRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8, marginTop: 6
    },

    catChip: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: colors.line,
        borderRadius: 18,
        paddingHorizontal: 12,
        paddingVertical: 7,
    },

    catChipActive: {
        backgroundColor: '#1c8a47',
        borderColor: 'white'
    },

    catText: {
        color: 'black',
        fontWeight: '700',
        fontSize: 12
    },

    catTextActive: {
        color: colors.white
    },

    primaryBtn: {
        backgroundColor: '#e580c1',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 22,
    },

    primaryText: {
        color: 'white',
        fontWeight: '800',
        fontSize: 14
    },

});