import React from 'react';
import {ScrollView, View} from 'react-native';
import {Card, ProgressBar, Text} from 'react-native-paper';
import MetricCard from 'src/components/MetricCard';
import SectionHeader from 'src/components/SectionHeader';
import tw from 'src/theme/tw';

const phases = [
  {label: '深睡', duration: '1h 45m', ratio: 0.32, color: '#4DE2C6'},
  {label: '浅睡', duration: '3h 10m', ratio: 0.58, color: '#7C5CFF'},
  {label: '快速眼动', duration: '35m', ratio: 0.1, color: '#FFCC4A'}
];

const SleepScreen = () => (
  <ScrollView style={tw`flex-1 bg-[#070B12]`} contentContainerStyle={tw`px-4 pt-4 pb-10`}>
    <SectionHeader title="睡眠质量" description="昨晚的完整睡眠报告" />
    <View style={tw`flex-row flex-wrap -mr-3`}>
      <MetricCard title="总时长" value="5h 50m" subtitle="目标 7h 30m" icon="bed" accent="#7C5CFF" />
      <MetricCard title="入睡效率" value="92%" subtitle="入睡 11 分钟" icon="timer-sand" accent="#4DE2C6" />
      <MetricCard title="鼾声" value="低" subtitle="0 次中断" icon="weather-windy" accent="#39B8FF" />
    </View>

    <SectionHeader title="睡眠阶段" description="根据心率与动作检测" />
    <Card style={tw`bg-white/5 border border-white/10`}>
      <Card.Content>
        {phases.map(phase => (
          <View key={phase.label} style={tw`mb-3`}>
            <View style={tw`flex-row justify-between`}>
              <Text style={tw`text-white/80`}>{phase.label}</Text>
              <Text style={tw`text-white/60 text-xs`}>{phase.duration}</Text>
            </View>
            <ProgressBar progress={phase.ratio} color={phase.color} style={tw`mt-2 rounded-full`} />
          </View>
        ))}
      </Card.Content>
    </Card>
  </ScrollView>
);

export default SleepScreen;
