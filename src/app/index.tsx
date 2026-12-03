import { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MonsterMockDataSource } from '../data/datasources/MonsterMockDataSource';
import { MonsterRepositoryImpl } from '../data/repositories/MonsterRepositoryImpl';
import { CartItem } from '../domain/entities/CartItem';
import { MonsterCan } from '../domain/entities/MonsterCan';
import { AddMonsterCanUseCase, NewMonsterCanInput } from '../domain/usecases/AddMonsterCanUseCase';
import { CalculateOrderSummaryUseCase } from '../domain/usecases/CalculateOrderSummaryUseCase';
import { DeleteMonsterCanUseCase } from '../domain/usecases/DeleteMonsterCanUseCase';
import { GetMonsterCansUseCase } from '../domain/usecases/GetMonsterCansUseCase';
import { AddCanScreen } from '../presentation/screems/AddCanScreen';
import { CartScreen } from '../presentation/screems/CartScreen';
import { CatalogScreen } from '../presentation/screems/CatalogScreen';
import { colors } from '../presentation/theme/colors';

type ActiveTab = 'catalog' | 'add' | 'cart';

export default function IndexScreen() {
  const { getCansUseCase, addCanUseCase, deleteCanUseCase, calcSummaryUseCase } = useMemo(() => {

    const ds = new MonsterMockDataSource();

    const repo = new MonsterRepositoryImpl(ds);

    return {
      getCansUseCase: new GetMonsterCansUseCase(repo),

      addCanUseCase: new AddMonsterCanUseCase(repo),

      deleteCanUseCase: new DeleteMonsterCanUseCase(repo),

      calcSummaryUseCase: new CalculateOrderSummaryUseCase(),
    };

  }, []);


  const [cans, setCans] = useState<MonsterCan[]>([]);

  const [cart, setCart] = useState<CartItem[]>([]);

  const [tab, setTab] = useState<ActiveTab>('catalog');


  const loadCans = async () => {

    const list = await getCansUseCase.execute();

    setCans(list);

  };

  useEffect(() => {
    loadCans();
  }, []);

  const handleAddToCart = (can: MonsterCan) => {
    setCart((prev) => {
      const found = prev.find((i) => i.can.id === can.id);
      if (found) {
        return prev.map((i) =>
          i.can.id === can.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { can, quantity: 1 }];
    });
  };

  const handleChangeQty = (canId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.can.id === canId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleAddCan = async (input: NewMonsterCanInput) => {
    await addCanUseCase.execute(input);
    await loadCans();
  };

  const handleDeleteCan = async (canId: string) => {
    await deleteCanUseCase.execute(canId);
    setCart((prev) => prev.filter((item) => item.can.id !== canId));
    await loadCans();
  };


  const summary = useMemo(() => calcSummaryUseCase.execute(cart), [cart, calcSummaryUseCase]);

  return (
    <SafeAreaView style={styles.root}>

      <StatusBar barStyle="dark-content" />

      <View style={styles.body}>
        {tab === 'catalog' && (
          <CatalogScreen
            cans={cans}
            cartCount={summary.totalCans}
            onAddToCart={handleAddToCart}
            onDeleteCan={handleDeleteCan}
            onOpenAddCan={() => setTab('add')}
            onOpenCart={() => setTab('cart')}
          />

        )}

        {tab === 'add' && (
          <AddCanScreen onSubmit={handleAddCan} onCancel={() => setTab('catalog')} />
        )}

        {tab === 'cart' && (
          <CartScreen
            items={cart}
            summary={summary}
            onChangeQty={handleChangeQty}
            onClearCart={() => setCart([])}
          />

        )}

      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => setTab('catalog')}>

          <Text style={[styles.navItem, tab === 'catalog' && styles.navActive]}>

            Menú

          </Text>

        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('add')}>

          <Text style={[styles.navItem, tab === 'add' && styles.navActive]}>

            + Lata

          </Text>

        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTab('cart')}>

          <Text style={[styles.navItem, tab === 'cart' && styles.navActive]}>

            Carrito ({summary.totalCans})

          </Text>

        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.cream
  },

  body: {
    flex: 1
  },

  bottomNav: {
    height: 62,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  navItem: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.muted
  },

  navActive: {
    color: colors.wine,
    fontWeight: '800'
  },

});