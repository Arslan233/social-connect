import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import ScreenWrapper from '../components/ScreenWrapper'; // Ensure the alias works or use relative paths
import { StatusBar } from 'react-native';
import { hp, wp } from '../helpers/common'; // Ensure these functions are defined and imported correctly
import {theme} from '../constants/theme';
import buttion from '../components/button';
const Welcome = () => {
  return (
    <ScreenWrapper bg="white">
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        {/* Welcome image */}
        <Image
          style={styles.welcomeImage}
          resizeMode="contain"
          source={require('../assets/images/welcome.png')} // Adjust the path if needed
        />
         
        {/* Title */}
        <View style={{ gap: 20 }}>
          <Text style={styles.title}>Linkup!</Text>
          <Text style={styles.punchline}>
            Where every through finds a home and every image tells the story.
          </Text>
        </View>
        <View style={styles.footer}>
          </View>
      </View>
      
    </ScreenWrapper>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    paddingHorizontal: wp(4),
  },
  welcomeImage: {
    height: hp(40),
    width: wp(100),
    alignSelf: 'center',
  },
  title: {
    color:theme.colors.text,
    fontSize:hp(4),
    textAlign:'center',
    fontWeight:theme.extraBold,

  },
  punchline:{
    textAlign:'center',
    paddingHorizontal:wp(10),
    fontSize:hp(1.7),
    color:theme.colors.text,
  }
});
