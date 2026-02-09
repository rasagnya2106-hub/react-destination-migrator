package src;

import 'package:flutter/material.dart';
import 'routes.dart';
import 'DeleteNoteButton.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Note App',
      initialRoute: '/',
      routes: {
        '/': (context) => HomeScreen(),
        '/deleteNote': (context) => DeleteNoteButton(documentId: ModalRoute.of(context)!.settings.arguments as String),
      },
    );
  }
}

class HomeScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Notes'),
      ),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            Navigator.pushNamed(context, '/deleteNote', arguments: 'someDocumentId');
          },
          child: Text('Delete Note'),
        ),
      ),
    );
  }
}