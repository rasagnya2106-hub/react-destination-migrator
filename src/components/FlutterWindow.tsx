package src.components

import 'package:flutter/material.dart';

class FlutterWindow extends StatelessWidget {
  final double width;
  final double height;
  final String title;

  FlutterWindow({required this.width, required this.height, required this.title});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(
          title: Text(title),
        ),
        body: Center(
          child: Text('Window dimensions: $width x $height'),
        ),
      ),
    );
  }
}

void main() {
  runApp(FlutterWindow(width: 800, height: 600, title: 'Flutter Window'));
}