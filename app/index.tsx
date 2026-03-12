import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '../constants/Colors';
import { CATEGORIES, Category, Place, PLACES } from '../constants/places';

type Filter = Category | 'todos';

/* ⭐ RATING */
function StarRating({ rating }: { rating: number }) {
  return (
    <Text style={styles.rating}>
      {'★'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
      <Text style={styles.ratingNumber}> {rating.toFixed(1)}</Text>
    </Text>
  );
}

/* 📍 TARJETA */
function PlaceCard({
  place,
  onPress,
}: {
  place: Place;
  onPress: (p: Place) => void;
}) {
  const cat = CATEGORIES[place.category];

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(place)}
      activeOpacity={0.9}
    >
      <View style={[styles.iconBox, { backgroundColor: cat.color + '30' }]}>
        <Text style={styles.icon}>{cat.icon}</Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.placeName}>{place.name}</Text>
        <Text style={styles.placeCategory}>{cat.label}</Text>

        <Text style={styles.address}>📍 {place.address}</Text>

        <View style={styles.cardFooter}>
          <StarRating rating={place.rating} />

          <View
            style={[
              styles.status,
              {
                backgroundColor: place.openNow
                  ? Colors.success + '22'
                  : Colors.danger + '22',
              },
            ]}
          >
            <Text
              style={{
                color: place.openNow ? Colors.success : Colors.danger,
                fontWeight: '700',
                fontSize: 12,
              }}
            >
              {place.openNow ? 'Abierto' : 'Cerrado'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

/* 📄 MODAL */
function DetailModal({
  place,
  onClose,
}: {
  place: Place;
  onClose: () => void;
}) {
  const cat = CATEGORIES[place.category];

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <Text style={styles.modalIcon}>{cat.icon}</Text>

        <Text style={styles.modalTitle}>{place.name}</Text>

        <StarRating rating={place.rating} />

        <Text style={styles.modalDescription}>{place.description}</Text>

        <Text style={styles.modalInfo}>📍 {place.address}</Text>
        <Text style={styles.modalInfo}>Categoría: {cat.label}</Text>

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeText}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* 🏠 HOME */
export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  const [filter, setFilter] = useState<Filter>('todos');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Place | null>(null);

  const filters: Filter[] = [
    'todos',
    'restaurant',
    'cafe',
    'parque',
    'museo',
    'shopping',
    'hotel',
  ];

  const filtered = useMemo(() => {
    return PLACES.filter((p) => {
      const matchCat = filter === 'todos' || p.category === filter;
      const matchSearch = p.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCat && matchSearch;
    });
  }, [filter, search]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Descubre Bogotá</Text>
        <Text style={styles.subtitle}>
          {filtered.length} lugares encontrados
        </Text>
      </View>

      {/* BUSCADOR */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Buscar lugares..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* FILTROS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {filters.map((f) => {
          const active = filter === f;
          const cat = f !== 'todos' ? CATEGORIES[f] : null;

          return (
            <TouchableOpacity
              key={f}
              style={[
                styles.filter,
                active && { backgroundColor: Colors.accent },
              ]}
              onPress={() => setFilter(f)}
            >
              <Text style={styles.filterText}>
                {cat ? cat.icon : '🌍'} {cat ? cat.label : 'Todos'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* LISTA */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard place={item} onPress={setSelected} />
        )}
        contentContainerStyle={styles.list}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={true}
        initialNumToRender={20}
      />

      {selected && (
        <DetailModal place={selected} onClose={() => setSelected(null)} />
      )}
    </View>
  );
}

/* 🎨 ESTILOS */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },

  header: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },

  subtitle: {
    color: Colors.textMuted,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 6,
  },

  searchInput: {
    flex: 1,
    paddingVertical: Platform.OS === 'web' ? 10 : 8,
    color: Colors.textPrimary,
  },

  filters: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 8,
  },

  filter: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.surface,
    borderRadius: 18,
  },

  filterText: {
    fontWeight: '600',
    color: Colors.textPrimary,
    fontSize: 13,
  },

  list: {
    padding: 12,
    paddingBottom: 100,
    flexGrow: 1,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  icon: {
    fontSize: 22,
  },

  cardContent: {
    flex: 1,
  },

  placeName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },

  placeCategory: {
    fontSize: 11,
    color: Colors.textMuted,
  },

  address: {
    fontSize: 11,
    color: Colors.textSecondary,
  },

  cardFooter: {
    marginTop: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  rating: {
    color: Colors.warning,
    fontSize: 12,
  },

  ratingNumber: {
    color: Colors.textSecondary,
    fontSize: 11,
  },

  status: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modal: {
    backgroundColor: Colors.surface,
    padding: 24,
    borderRadius: 20,
    width: '100%',
    maxWidth: 420,
  },

  modalIcon: {
    fontSize: 48,
    textAlign: 'center',
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 6,
    color: Colors.textPrimary,
  },

  modalDescription: {
    textAlign: 'center',
    color: Colors.textSecondary,
    marginVertical: 10,
  },

  modalInfo: {
    textAlign: 'center',
    marginTop: 4,
    color: Colors.textPrimary,
  },

  closeButton: {
    backgroundColor: Colors.accent,
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },

  closeText: {
    textAlign: 'center',
    fontWeight: '800',
  },
});