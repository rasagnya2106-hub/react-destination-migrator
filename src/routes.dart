package src;

import 'package:flutter/material.dart';
import 'delete_note_button.dart';
import 'update_note.dart';

class AppRoutes {
  static const String deleteNote = '/delete-note';
  static const String updateNote = '/update-note';

  static Route<dynamic> generateRoute(RouteSettings settings) {
    switch (settings.name) {
      case deleteNote:
        return MaterialPageRoute(builder: (_) => DeleteNoteButton());
      case updateNote:
        return MaterialPageRoute(builder: (_) => UpdateNote());
      default:
        return MaterialPageRoute(builder: (_) => NotFoundPage());
    }
  }
}

class NotFoundPage extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Not Found')),
      body: Center(child: Text('Page not found')),
    );
  }
}