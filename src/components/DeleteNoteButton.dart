package src.components;

import 'package:flutter/material.dart';
import 'package:your_project/database.dart';

class DeleteNoteButton extends StatefulWidget {
  final String documentId;

  DeleteNoteButton({required this.documentId});

  @override
  _DeleteNoteButtonState createState() => _DeleteNoteButtonState();
}

class _DeleteNoteButtonState extends State<DeleteNoteButton> {
  bool isLoading = false;
  String? message;

  void deleteNote() async {
    setState(() {
      isLoading = true;
      message = null;
    });

    try {
      await Database.deleteNoteById(widget.documentId);
      setState(() {
        message = 'Note deleted successfully';
      });
    } catch (e) {
      setState(() {
        message = 'Error deleting note: $e';
      });
    } finally {
      setState(() {
        isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        ElevatedButton(
          onPressed: isLoading ? null : deleteNote,
          child: isLoading ? CircularProgressIndicator() : Text('Delete Note'),
        ),
        if (message != null) 
          Padding(
            padding: const EdgeInsets.only(top: 8.0),
            child: Text(message!, style: TextStyle(color: Colors.red)),
          ),
      ],
    );
  }
}