import React from 'react';
import {ScrollView, View} from 'react-native';
import {Button, Card, Text} from 'react-native-paper';
import MetricCard from 'src/components/MetricCard';
import SectionHeader from 'src/components/SectionHeader';
import tw from 'src/theme/tw';

const meals = [
  {name: '早餐', kcal: 420, macros: '蛋白质 28g · 碳水 45g · 脂肪 12g'},
  {name: '午餐', kcal: 610, macros: '蛋白质 42g · 碳水 70g · 脂肪 18g'},
  {name: '晚餐', kcal: 540, macros: '蛋白质 36g · 碳水 60g · 脂肪 20g'}
];

const NutritionScreen = () => (
  <ScrollView style={tw`flex-1 bg-[#070B12]`} contentContainerStyle={tw`px-4 pt-4 pb-10`}>
    <SectionHeader title="营养概览" description="自动同步最新摄入记录" />
    <View style={tw`flex-row flex-wrap -mr-3`}>
      <MetricCard title="今日热量" value="1,570 kcal" subtitle="目标 1,900 kcal" icon="fire" accent="#FF4D7D" />
      <MetricCard title="水分" value="1.6 L" subtitle="补水良好" icon="cup-water" accent="#39B8FF" />
      <MetricCard title="蛋白质" value="105 g" subtitle="达成 88%" icon="food-drumstick" accent="#4DE2C6" />
    </View>

    <SectionHeader
      title="餐次详情"
      description="查看摄入与宏量营养素"
      action={<Button textColor="#4DE2C6">添加记录</Button>}
    />
    <View style={tw`gap-3`}>
      {meals.map(meal => (
        <Card key={meal.name} style={tw`bg-white/5 border border-white/10`}>
          <Card.Title title={meal.name} titleStyle={tw`text-white`} subtitle={`${meal.kcal} kcal`} />
          <Card.Content>
            <Text style={tw`text-white/70 text-xs`}>{meal.macros}</Text>
          </Card.Content>
        </Card>
      ))}
    </View>
  </ScrollView>
);

export default NutritionScreen;
