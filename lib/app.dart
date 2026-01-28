package lib;

import 'package:flutter/material.dart';

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'My Application',
      initialRoute: '/',
      routes: {
        '/': (context) => Scaffold(appBar: AppBar(title: Text('Home'))),
        '/second': (context) => Scaffold(appBar: AppBar(title: Text('Second Page'))),
      },
    );
  }
}