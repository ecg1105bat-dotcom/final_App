import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MonsterCan } from '../../domain/entities/MonsterCan';
import { CanCard } from '../components/CanCard';
import { CategoryChips, CategoryFilter } from '../components/CategoryChips';
import { colors } from '../theme/colors';

interface Props {
    cans: MonsterCan[];
    cartCount: number;
    onAddToCart: (can: MonsterCan) => void;
    onDeleteCan: (canId: string) => void;
    onOpenAddCan: () => void;
    onOpenCart: () => void;
}

const CATEGORIES: CategoryFilter[] = ['Todos', 'Clásicas', 'Ultra', 'Frutales', 'Bebidas'];

export const CatalogScreen: React.FC<Props> = ({
    cans,
    cartCount,
    onAddToCart,
    onDeleteCan,
    onOpenAddCan,
    onOpenCart,
}) => {

    const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todos');

    const filteredCans = useMemo(() => {
        if (selectedCategory === 'Todos') return cans;

        return cans.filter((c) => c.category === selectedCategory);
    }, [cans, selectedCategory]);

    const confirmDelete = (can: MonsterCan) => {
        Alert.alert(
            'Eliminar del catalogo',
            '¿Seguro que deseas eliminar "${can.name}" del catalogo?',
            [ {text: 'Cancelar', style: 'cancel'},
                {text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => onDeleteCan(can.id),
                },
            ]
        );
    };


    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <View style={styles.header}>

                <View>
                    <Text style={styles.logo}>

                        MONSTER DEPOT

                    </Text>

                    <Text style={styles.subhead}>

                        Pide tus latas frías a domicilio

                    </Text>

                </View>
                <TouchableOpacity style={styles.pill} onPress={onOpenCart}>
                    <Text style={styles.pillText}>

                        Carrito · {cartCount}

                    </Text>

                </TouchableOpacity>
            </View>

            <View style={styles.hero}>
                <View style={styles.heroText}>
                    <Text style={styles.heroTitle}>

                        Energía fría,{'\n'}a tu puerta

                    </Text>

                    <Text style={styles.heroSub}>

                        Arma tu pack de latas o agrega sabores

                    </Text>

                    <TouchableOpacity style={styles.heroBtn} onPress={onOpenAddCan}>

                        <Text style={styles.heroBtnText}>

                            + Nueva lata

                        </Text>

                    </TouchableOpacity>

                </View>
                <Text style={styles.heroBadge}>

                    ⚡

                </Text>

            </View>

            <Text style={styles.sectionTitle}>

                Categorías

            </Text>

            <CategoryChips
                categories={CATEGORIES}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
            />

            <View style={styles.rowHeader}>
                <Text style={styles.sectionTitle}>

                    Latas disponibles

                </Text>

                <Text style={styles.tiny}>

                    {filteredCans.length} opciones

                </Text>
            </View>

            <View style={styles.grid}>
                {filteredCans.map((can) => (
                    <CanCard 
                    key={can.id} 
                    can={can} 
                    onAdd={onAddToCart} 
                    onDelete={confirmDelete}/>
                ))}

            </View>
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

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },

    logo: {
        fontSize: 21,
        fontWeight: '900',
        color: colors.wine,
        letterSpacing: -0.5
    },

    subhead: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 2
    },

    pill: {
        backgroundColor: colors.white,
        paddingHorizontal: 13,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.line,
    },

    pillText: {
        color: colors.wine,
        fontWeight: '700',
        fontSize: 12
    },

    hero: {
        backgroundColor: colors.wine,
        borderRadius: 22,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },

    heroText: {
        flex: 1,
        paddingRight: 10
    },

    heroTitle: {
        color: colors.white,
        fontSize: 23,
        fontWeight: '900',
        lineHeight: 27
    },

    heroSub: {
        color: '#f6dce4',
        fontSize: 12, marginTop: 6
    },

    heroBtn: {
        backgroundColor: colors.white,
        alignSelf: 'flex-start',
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 10,
        marginTop: 12,
    },

    heroBtnText: {
        color: colors.wine,
        fontWeight: '800',
        fontSize: 12
    },

    heroBadge: {
        fontSize: 54
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: colors.ink
    },

    rowHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
        marginBottom: 10,
    },

    tiny: {
        fontSize: 11,
        color: colors.muted
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },

});