import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';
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

    const [saving, setSaving] = useState(false);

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

            <Text style={styles.sub}>Agrega una presentación de Monster al catálogo.</Text>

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
                            <Text style={[styles.catText, active && styles.catTextActive]}>{item}</Text>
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
        backgroundColor:
            colors.cream
    },

    content: {
        padding: 18,
        paddingBottom: 95
    },

    back: {
        color: colors.wine,
        fontWeight: '700',
        fontSize: 13
    },

    title: {
        fontSize: 23,
        fontWeight: '900',
        color: colors.ink,
        marginTop: 10
    },

    sub: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 3,
        marginBottom: 14
    },

    label: {
        fontSize: 12,
        fontWeight: '700', color:
            colors.ink, marginTop: 10,
        marginBottom: 5
    },

    input: {
        backgroundColor: colors.white,
        borderRadius: 12,
        paddingHorizontal: 13,
        paddingVertical: 11,
        borderWidth: 1,
        borderColor: colors.line,
        fontSize: 13,
        color: colors.ink,
    },

    catRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 6
    },

    catChip: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.line,
        borderRadius: 18,
        paddingHorizontal: 12,
        paddingVertical: 7,
    },

    catChipActive: {
        backgroundColor: colors.wine,
        borderColor: colors.wine
    },

    catText: {
        color: colors.wine,
        fontWeight: '700',
        fontSize: 12
    },

    catTextActive: {
        color: colors.white
    },

    primaryBtn: {
        backgroundColor: colors.wine,
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 22,
    },

    primaryText: {
        color: colors.white,
        fontWeight: '800',
        fontSize: 14
    },

});