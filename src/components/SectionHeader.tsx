import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import tw from 'src/theme/tw';

type SectionHeaderProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

const SectionHeader: React.FC<SectionHeaderProps> = ({title, description, action}) => (
  <View style={tw`flex-row items-center justify-between mb-3`}>
    <View>
      <Text style={tw`text-white text-lg font-semibold`}>{title}</Text>
      {description ? <Text style={tw`text-white/70 text-xs mt-0.5`}>{description}</Text> : null}
    </View>
    {action}
  </View>
);

export default SectionHeader;
