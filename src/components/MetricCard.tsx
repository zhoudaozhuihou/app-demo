import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Card, Text, useTheme} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import tw from 'src/theme/tw';

export type MetricCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  trend?: string;
  accent?: string;
  onPress?: () => void;
};

const MetricCard: React.FC<MetricCardProps> = ({title, value, subtitle, icon, trend, accent, onPress}) => {
  const {colors} = useTheme();

  return (
    <Card
      onPress={onPress}
      style={[styles.card, tw`bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)]`]}
    >
      <View style={styles.row}>
        <Icon name={icon} color={accent ?? colors.primary} size={20} />
        {trend ? <Text style={tw`text-xs text-white/60`}>{trend}</Text> : null}
      </View>
      <View style={tw`mt-2`}>
        <Text style={tw`text-xs text-white/70`}>{title}</Text>
        <Text style={tw`text-2xl font-semibold text-white mt-1`}>{value}</Text>
        {subtitle ? <Text style={tw`text-xs text-white/60 mt-1`}>{subtitle}</Text> : null}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 12,
    flex: 1,
    marginRight: 12,
    marginBottom: 12,
    minWidth: 140
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
});

export default MetricCard;
