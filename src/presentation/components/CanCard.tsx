import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MonsterCan } from '../../domain/entities/MonsterCan';
import { colors } from '../theme/colors';

interface Props {
    can: MonsterCan;
    onAdd: (can: MonsterCan) => void;
}

export const CanCard: React.FC<Props> = ({ can, onAdd }) => {
    return (
        <View style={styles.card}>
            <View style={styles.artBox}>

                <Text style={styles.emoji}>{can.badgeEmoji}</Text>
                <Text style={styles.mlTag}>{can.volumeMl}

                    ml

                </Text>
            </View>
            <Text style={styles.title} numberOfLines={1}>

                {can.name}

            </Text>

            <Text style={styles.sub} numberOfLines={2}>

                {can.flavor}

            </Text>

            <View style={styles.footer}>
                <Text style={styles.price}>

                    ${can.price}

                </Text>
                <TouchableOpacity onPress={() => onAdd(can)} style={styles.addBtn}>

                    <Text style={styles.addText}>

                        Agregar +

                    </Text>

                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: '48.5%',
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 11,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#efe7e4',
    },

    artBox: {
        backgroundColor: colors.sand,
        borderRadius: 12,
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 9,
        position: 'relative',
    },

    emoji: {
        fontSize: 44
    },

    mlTag: {
        position: 'absolute',
        top: 8,
        right: 8,
        fontSize: 10,
        fontWeight: '700',
        color: colors.wine,
        backgroundColor: colors.white,
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 10,
    },

    title: {
        fontWeight: '800',
        fontSize: 13, color:
            colors.ink,
        marginBottom: 3
    },

    sub: {
        fontSize: 11,
        color: colors.muted,
        minHeight: 28
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 6,
    },

    price: {
        fontSize: 15,
        fontWeight: '800',
        color: colors.wine
    },

    addBtn: {
        backgroundColor: '#f8ecef',
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 8,
    },

    addText: {
        fontSize: 11,
        fontWeight: '800',
        color: colors.wine
    },

});