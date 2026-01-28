package src.components;

import React, { useEffect } from 'react';
import { AppRegistry, View, Text } from 'react-native';
import { NativeModules } from 'react-native';

const { FlutterWindow } = NativeModules;

const FlutterWindowComponent = ({ title, width, height }) => {
  useEffect(() => {
    const createWindow = async () => {
      try {
        await FlutterWindow.createWindow(title, width, height);
      } catch (error) {
        console.error('Failed to create window:', error);
        process.exit(1);
      }
    };

    createWindow();

    const handleClose = () => {
      process.exit(0);
    };

    FlutterWindow.on('close', handleClose);

    return () => {
      FlutterWindow.off('close', handleClose);
    };
  }, [title, width, height]);

  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
};

AppRegistry.registerComponent('FlutterWindow', () => FlutterWindowComponent);
export default FlutterWindowComponent;