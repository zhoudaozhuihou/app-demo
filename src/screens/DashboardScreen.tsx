import React from 'react';
import {ScrollView, View} from 'react-native';
import {Button, Chip, Text} from 'react-native-paper';
import ActivityChip from 'src/components/ActivityChip';
import MetricCard from 'src/components/MetricCard';
import SectionHeader from 'src/components/SectionHeader';
import tw from 'src/theme/tw';

const insights = [
  {title: '心率', value: '72 bpm', icon: 'heart-pulse', subtitle: '静息心率', accent: '#4DE2C6'},
  {title: '血氧', value: '98%', icon: 'lungs', subtitle: '平均 SpO₂', accent: '#39B8FF'},
  {title: '步数', value: '8.2k', icon: 'walk', subtitle: '今天已走', accent: '#FFCC4A'}
];

const liveMetrics = [
  {label: '运动时间', value: '42 分钟', icon: 'clock-outline'},
  {label: '活跃卡路里', value: '352 kcal', icon: 'fire'},
  {label: '训练负荷', value: '中等', icon: 'trending-up'}
];

const DashboardScreen = () => {
  return (
    <ScrollView style={tw`flex-1 bg-[#070B12]`} contentContainerStyle={tw`px-4 pt-4 pb-8`}>
      <View style={tw`flex-row items-center justify-between mb-4`}>
        <View>
          <Text style={tw`text-white text-xs`}>Hi, Serena</Text>
          <Text style={tw`text-white text-2xl font-semibold mt-1`}>Health Dashboard</Text>
        </View>
        <Button mode="contained-tonal" compact onPress={() => {}}>
          实时同步
        </Button>
      </View>

      <View style={tw`flex-row flex-wrap -mr-3`}>
        {insights.map(item => (
          <MetricCard key={item.title} {...item} />
        ))}
      </View>

      <SectionHeader title="实时状态" description="来自最新的传感器数据" />
      <View style={tw`flex-row flex-wrap mb-4`}>
        {liveMetrics.map(item => (
          <ActivityChip key={item.label} {...item} />
        ))}
      </View>

      <SectionHeader
        title="今日计划"
        description="快速跳转到运动、睡眠或营养记录"
        action={<Chip mode="outlined" icon="lightning-bolt" textStyle={tw`text-white/80`}>智能建议</Chip>}
      />
      <View style={tw`gap-3`}>
        <Button
          mode="contained"
          icon="dumbbell"
          style={tw`bg-[#4DE2C6]`}
          contentStyle={tw`py-1.5`}
          onPress={() => {}}
        >
          开始力量训练
        </Button>
        <Button mode="outlined" icon="food-apple-outline" textColor="#FFCC4A" onPress={() => {}}>
          记录午餐
        </Button>
        <Button mode="outlined" icon="weather-night" textColor="#7C5CFF" onPress={() => {}}>
          安排小憩
        </Button>
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;
