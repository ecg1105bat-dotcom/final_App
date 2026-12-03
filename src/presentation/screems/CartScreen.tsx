import React from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CartItem, OrderSummary } from '../../domain/entities/CartItem';
import { colors } from '../theme/colors';

interface Props {
    items: CartItem[];
    summary: OrderSummary;
    onChangeQty: (canId: string, delta: number) => void;
    onClearCart: () => void;
}

export const CartScreen: React.FC<Props> = ({
    items,
    summary,
    onChangeQty,
    onClearCart,

}) => {

    const handleConfirmDemoOrder = () => {

        if (items.length === 0) return;
        Alert.alert(
            'Pedido registrado (ejemplo)',
            `Total a pagar: $${summary.total} MXN por ${summary.totalCans} lata(s).`,
            [{ text: 'Aceptar', onPress: onClearCart }]

        );
    };

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>

            <Text style={styles.title}>

                Tu pedido de Monster

            </Text>

            <Text style={styles.sub}>

                Revisa cantidades antes de confirmar

            </Text>

            <View style={styles.card}>
                {items.length === 0 ? (
                    <Text style={styles.empty}>

                        Tu carrito está vacío. Agrega latas desde el menú

                    </Text>

                ) : (

                    items.map(({ can, quantity }) => (
                        <View key={can.id} style={styles.itemRow}>

                            <View style={styles.thumbBox}>
                                {can.imageUri ? (

                                    <Image
                                        source={{ uri: can.imageUri }}
                                        style={styles.thumbImg}
                                        resizeMode="cover"
                                    />

                                ) : (

                                    <Text style={styles.emoji}>{can.badgeEmoji}</Text>

                                )}

                            </View>

                            <View style={styles.info}>
                                <Text style={styles.itemName}>{can.name}</Text>
                                <Text style={styles.itemMeta}>

                                    {can.volumeMl} ml · ${can.price} c/u
                                </Text>

                            </View>

                            <View style={styles.qtyBox}>

                                <TouchableOpacity onPress={() => onChangeQty(can.id, -1)} style={styles.qtyBtn}>

                                    <Text style={styles.qtySymbol}>

                                        -

                                    </Text>

                                </TouchableOpacity>

                                <Text style={styles.qtyNum}>{quantity}</Text>

                                <TouchableOpacity onPress={() => onChangeQty(can.id, 1)} style={styles.qtyBtn}>
                                    <Text style={styles.qtySymbol}>

                                        +

                                    </Text>
                                </TouchableOpacity>

                            </View>
                        </View>

                    ))

                )}

            </View>

            <View style={styles.card}>

                <View style={styles.line}>
                    <Text style={styles.muted}>

                        Subtotal

                    </Text>
                    <Text style={styles.bold}>

                        $ {summary.subtotal}

                    </Text>
                </View>
                <View style={styles.line}>
                    <Text style={styles.muted}>

                        Envío fijo (ejemplo)

                    </Text>
                    <Text style={styles.bold}>

                        ${summary.shippingFee}

                    </Text>
                </View>

                <View style={styles.divider} />
                <View style={styles.line}>

                    <Text style={styles.totalLabel}>

                        Total

                    </Text>

                    <Text style={styles.totalValue}>

                        ${summary.total}

                    </Text>
                </View>

            </View>

            <TouchableOpacity
                style={[styles.primaryBtn, items.length === 0 && { opacity: 0.45 }]}
                disabled={items.length === 0}
                onPress={handleConfirmDemoOrder}
            >
                <Text style={styles.primaryText}>

                    Confirmar pedido · ${summary.total}

                </Text>

            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({

    screen: {
        flex: 1,
        backgroundColor: colors.cream
    },

    content: {
        padding: 18,
        paddingBottom: 95
    },

    title: {
        fontSize: 23,
        fontWeight: '900', color:
            colors.ink
    },

    sub: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 3,
        marginBottom: 14
    },

    card: {
        backgroundColor: colors.white,
        borderRadius: 16,
        padding: 15,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#efe7e4',
    },

    empty: {
        color: colors.muted,
        fontSize: 13,
        textAlign: 'center',
        paddingVertical: 16
    },

    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f3ece9',
    },

    thumbBox: {
        width: 48,
        height: 48,
        borderRadius: 11,
        backgroundColor: colors.sand,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
        overflow: 'hidden',
    },

    thumbImg: {
        width: '100%',
        height: '100%'
    },

    emoji: {
        fontSize: 25
    },

    info: {
        flex: 1
    },

    itemName: {
        fontWeight: '800',
        fontSize: 13, color:
            colors.ink
    },

    itemMeta: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 2
    },

    qtyBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },

    qtyBtn: {
        width: 26,
        height: 26,
        borderRadius: 8,
        backgroundColor: colors.sand,
        alignItems: 'center',
        justifyContent: 'center',
    },

    qtySymbol: {
        fontWeight: '800',
        color: colors.wine,
        fontSize: 14
    },

    qtyNum: {
        fontWeight: '800',
        fontSize: 13, color:
            colors.ink, minWidth: 16,
        textAlign: 'center'
    },

    line: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 5
    },

    muted: {
        color: colors.muted,
        fontSize: 13
    },

    bold: {
        color: colors.ink,
        fontWeight: '700',
        fontSize: 13
    },

    divider: {
        height: 1,
        backgroundColor:
            colors.line,
        marginVertical: 8
    },

    totalLabel: {
        fontSize: 15,
        fontWeight: '800',
        color: colors.ink
    },

    totalValue: {
        fontSize: 16,
        fontWeight: '900',
        color: colors.wine
    },

    primaryBtn: {
        backgroundColor: colors.wine,
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },

    primaryText: {
        color: colors.white,
        fontWeight: '800',
        fontSize: 14
    },

});