import React from 'react';
import {ScrollView, View} from 'react-native';
import {Button, Card, ProgressBar, Text} from 'react-native-paper';
import MetricCard from 'src/components/MetricCard';
import SectionHeader from 'src/components/SectionHeader';
import tw from 'src/theme/tw';

const sessions = [
  {name: '力量训练', duration: '45 分钟', energy: '430 kcal', progress: 0.7},
  {name: 'HIIT 间歇', duration: '20 分钟', energy: '250 kcal', progress: 0.45},
  {name: '轻松跑', duration: '30 分钟', energy: '210 kcal', progress: 0.35}
];

const WorkoutScreen = () => (
  <ScrollView style={tw`flex-1 bg-[#070B12]`} contentContainerStyle={tw`px-4 pt-4 pb-10`}>
    <SectionHeader title="训练负荷" description="根据心率与功率计算" />
    <View style={tw`flex-row flex-wrap -mr-3`}>
      <MetricCard title="今日得分" value="82" subtitle="平衡区间" icon="lightning-bolt" accent="#7C5CFF" />
      <MetricCard title="恢复时间" value="14 h" subtitle="预计恢复" icon="moon-waning-crescent" accent="#39B8FF" />
      <MetricCard title="VO₂ Max" value="46" subtitle="ml/kg/min" icon="chart-line" accent="#FF4D7D" />
    </View>

    <SectionHeader title="训练计划" description="点击开始或编辑" />
    <View style={tw`gap-3`}>
      {sessions.map(session => (
        <Card key={session.name} style={tw`bg-white/5 border border-white/10`}>
          <Card.Title title={session.name} titleStyle={tw`text-white text-base font-semibold`} subtitle={session.duration} />
          <Card.Content>
            <Text style={tw`text-white/80 text-xs mb-2`}>预计能量消耗 {session.energy}</Text>
            <ProgressBar progress={session.progress} color="#4DE2C6" style={tw`rounded-full`} />
          </Card.Content>
          <Card.Actions>
            <Button onPress={() => {}} textColor="#4DE2C6">
              开始
            </Button>
            <Button onPress={() => {}} textColor="#FFFFFF">编辑</Button>
          </Card.Actions>
        </Card>
      ))}
    </View>
  </ScrollView>
);

export default WorkoutScreen;
