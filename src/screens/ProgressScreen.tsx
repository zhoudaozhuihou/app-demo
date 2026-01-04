import React from 'react';
import {ScrollView, View} from 'react-native';
import {Card, Chip, Text} from 'react-native-paper';
import SectionHeader from 'src/components/SectionHeader';
import tw from 'src/theme/tw';

const trends = [
  {title: '周运动量', value: '+12%', detail: '较上周', color: '#4DE2C6'},
  {title: '平均睡眠', value: '6h 40m', detail: '稳态', color: '#7C5CFF'},
  {title: '月度热量差', value: '-320 kcal', detail: '能量赤字', color: '#FF4D7D'}
];

const highlights = [
  '保持 4 天连续训练，心肺适能提升',
  '每日步数稳定在 8k 以上，活动度优良',
  '营养摄入与目标差距缩小，宏量均衡'
];

const ProgressScreen = () => (
  <ScrollView style={tw`flex-1 bg-[#070B12]`} contentContainerStyle={tw`px-4 pt-4 pb-10`}>
    <SectionHeader title="趋势概览" description="跨运动、营养与睡眠的关键趋势" />
    <View style={tw`gap-3 mb-4`}>
      {trends.map(trend => (
        <Card key={trend.title} style={tw`bg-white/5 border border-white/10`}>
          <Card.Title
            title={trend.title}
            titleStyle={tw`text-white`}
            right={() => (
              <Chip style={tw`mr-3`} textStyle={tw`text-white`}>
                {trend.value}
              </Chip>
            )}
          />
          <Card.Content>
            <Text style={tw`text-white/70 text-xs`}>{trend.detail}</Text>
          </Card.Content>
        </Card>
      ))}
    </View>

    <SectionHeader title="亮点" description="来自教练助手的简要点评" />
    <Card style={tw`bg-white/5 border border-white/10`}>
      <Card.Content>
        {highlights.map(item => (
          <Text key={item} style={tw`text-white/80 mb-2`}>
            • {item}
          </Text>
        ))}
      </Card.Content>
    </Card>
  </ScrollView>
);

export default ProgressScreen;
