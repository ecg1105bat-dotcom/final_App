import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import { MonsterSupabaseDataSource } from '../data/datasources/MonsterSupabaseDataSource';
import { AuthRepositoryImpl } from '../domain/repositories/AuthRepositoryImpl';
import { MonsterRepositoryImpl } from '../data/repositories/MonsterRepositoryImpl';
import { AuthUser } from '../domain/entities/AuthUser';
import { CartItem } from '../domain/entities/CartItem';
import { MonsterCan } from '../domain/entities/MonsterCan';
import { AddMonsterCanUseCase, NewMonsterCanInput } from '../domain/usecases/AddMonsterCanUseCase';
import { GetCurrentUserUseCase, SignInUseCase, SignOutUseCase, SignUpUseCase, } from '../domain/usecases/AuthUseCases';
import { CalculateOrderSummaryUseCase } from '../domain/usecases/CalculateOrderSummaryUseCase';
import { DeleteMonsterCanUseCase } from '../domain/usecases/DeleteMonsterCanUseCase';
import { GetMonsterCansUseCase } from '../domain/usecases/GetMonsterCansUseCase';
import { AddCanScreen } from '../presentation/screems/AddCanScreen';
import { AuthScreen } from '../presentation/screems/AuthScreen';
import { CartScreen } from '../presentation/screems/CartScreen';
import { CatalogScreen } from '../presentation/screems/CatalogScreen';
import { colors } from '../presentation/theme/colors';

type ActiveTab = 'catalog' | 'add' | 'cart' | 'auth';

export default function IndexScreen() {
  const useCases = useMemo(() => {

    const canDs = new MonsterSupabaseDataSource();

    const canRepo = new MonsterRepositoryImpl(canDs);

    const authRepo = new AuthRepositoryImpl();

    return {
      getCansUseCase: new GetMonsterCansUseCase(canRepo),

      addCanUseCase: new AddMonsterCanUseCase(canRepo),

      deleteCanUseCase: new DeleteMonsterCanUseCase(canRepo),

      calcSummaryUseCase: new CalculateOrderSummaryUseCase(),

      getCurrentUserUseCase: new GetCurrentUserUseCase(authRepo),

      signInUseCase: new SignInUseCase(authRepo),

      signUpUseCase: new SignUpUseCase(authRepo),

      signOutUseCase: new SignOutUseCase(authRepo),

    };

  }, []);

  const [cans, setCans] = useState<MonsterCan[]>([]);

  const [cart, setCart] = useState<CartItem[]>([]);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  const [checkingAuth, setCheckingAuth] = useState(true);

  const [tab, setTab] = useState<ActiveTab>('catalog');


  const loadCans = async () => {
    try {
      const list = await useCases.getCansUseCase.execute();
      setCans(list);
    } catch (err) {
      Alert.alert(
        'Conexión Supabase',
        err instanceof Error ? err.message : 'Verifica tu URL y API Key de Supabase.'
      );
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const user = await useCases.getCurrentUserUseCase.execute();
        setCurrentUser(user);
      } catch {
        setCurrentUser(null);
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [useCases]);

  useEffect(() => {
    if (currentUser) {
      loadCans();
    }
  }, [currentUser]);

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
    await useCases.addCanUseCase.execute(input);
    await loadCans();
  };

  const handleDeleteCan = async (canId: string) => {
    await useCases.deleteCanUseCase.execute(canId);
    setCart((prev) => prev.filter((item) => item.can.id !== canId));
    await loadCans();
  };

  const handleSignIn = async (email: string, password: string) => {
    const user = await useCases.signInUseCase.execute(email, password);
    setCurrentUser(user);
    setTab('catalog');
  };

  const handleSignUp = async (email: string, password: string, avatarUri?: string) => {
    const res = await useCases.signUpUseCase.execute(email, password, avatarUri);
    if (res.user) {
      setCurrentUser(res.user);
      setTab('catalog');
    }
    return { requiresEmailConfirmation: res.requiresEmailConfirmation };
  };

  const handleSignOut = async () => {
    await useCases.signOutUseCase.execute();
    setCurrentUser(null);
    setCart([]);
    setTab('catalog');
  };

  const summary = useMemo(
    () => useCases.calcSummaryUseCase.execute(cart),
    [cart, useCases]
  );

  if (checkingAuth) {
    return (
      <SafeAreaView style={styles.loaderRoot}>
        <StatusBar barStyle="dark-content" />

        <ActivityIndicator size="large" color={colors.wine} />
      </SafeAreaView>
    );
  }


  if (!currentUser) {
    return (
      <SafeAreaView style={styles.root}>
        <StatusBar barStyle="dark-content" />
        <AuthScreen
          currentUser={null}
          onSignIn={handleSignIn}
          onSignUp={handleSignUp}
          onSignOut={handleSignOut}
        />
      </SafeAreaView>

    );
  }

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
        {tab === 'auth' && (
          <AuthScreen
            currentUser={currentUser}
            onSignIn={handleSignIn}
            onSignUp={handleSignUp}
            onSignOut={handleSignOut}
            onBackToMenu={() => setTab('catalog')}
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

        <TouchableOpacity onPress={() => setTab('auth')}>
          <Text style={[styles.navItem, tab === 'auth' && styles.navActive]}>

            Cuenta

          </Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const androidTop = Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;

const styles = StyleSheet.create({
  loaderRoot: {
    flex: 1,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },

  root: {
    flex: 1,
    backgroundColor: colors.cream,
    paddingTop: androidTop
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