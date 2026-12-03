import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

export type CategoryFilter = 'Todos' | 'Clásicas' | 'Ultra' | 'Frutales' | 'Bebidas';

interface Props {
  categories: CategoryFilter[];
  selected: CategoryFilter;
  onSelect: (category: CategoryFilter) => void;
}

export const CategoryChips: React.FC<Props> = ({ categories, selected, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {categories.map((cat) => {
        const active = cat === selected;
        return (
          <TouchableOpacity
            key={cat}
            onPress={() => onSelect(cat)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{cat}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({

  row: { 
    gap: 8, 
    paddingVertical: 12 
  },

  chip: {
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
  },
  
  chipActive: {
    backgroundColor: colors.wine,
    borderColor: colors.wine,
  },

  label: { color: 
    colors.wine, 
    fontWeight: '700', 
    fontSize: 12 
  },

  labelActive: { 
    color: colors.white 
  },
  
});