import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Chip, Text} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import tw from 'src/theme/tw';

export type ActivityChipProps = {
  icon: string;
  label: string;
  value: string;
  accent?: string;
};

const ActivityChip: React.FC<ActivityChipProps> = ({icon, label, value, accent}) => (
  <Chip
    compact
    mode="outlined"
    style={[styles.chip, tw`border border-white/15 bg-white/5`]}
    textStyle={tw`text-white/80`}
    icon={() => <Icon name={icon} color={accent ?? '#4DE2C6'} size={18} />}
  >
    <View style={tw`flex-row items-center gap-2`}>
      <Text style={tw`text-white/70 text-xs`}>{label}</Text>
      <Text style={tw`text-white font-semibold text-sm`}>{value}</Text>
    </View>
  </Chip>
);

const styles = StyleSheet.create({
  chip: {
    borderRadius: 14,
    marginRight: 8,
    marginBottom: 8
  }
});

export default ActivityChip;
