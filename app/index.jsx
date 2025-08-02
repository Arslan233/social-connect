import { View, Text, Button } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import ScreenWrapper from '@/components/ScreenWrapper';
//import welcome from './welcome';

const Index = () => {
  const navigation = useNavigation(); // Use navigation instead of route

  return (
    <ScreenWrapper>
      <Text>Index</Text>
      <Button title="Welcome" onPress={() => navigation.navigate('welcome')} />
    </ScreenWrapper>
  );
};

export default Index;
