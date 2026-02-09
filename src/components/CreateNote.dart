package src.components;

import 'package:flutter/material.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:get/get.dart';
import 'package:your_project/services/database.dart';

class CreateNote extends StatefulWidget {
  final DocumentSnapshot? document;

  CreateNote({Key? key, this.document}) : super(key: key);

  @override
  _CreateNoteState createState() => _CreateNoteState();
}

class _CreateNoteState extends State<CreateNote> {
  String title = '';

  @override
  void initState() {
    super.initState();
    if (widget.document != null) {
      title = widget.document!['title'] ?? '';
    }
  }

  void _saveNote() async {
    String userId = await Database.getCurrentUserId();
    Timestamp timestamp = Timestamp.now();

    if (widget.document == null) {
      await Database.addNote({
        'title': title,
        'userId': userId,
        'createdAt': timestamp,
      }).then((_) {
        Get.snackbar('Success', 'Note created successfully');
      }).catchError((error) {
        Get.snackbar('Error', 'Failed to create note: $error');
      });
    } else {
      await Database.updateNoteById(widget.document!.id, {
        'title': title,
        'updatedAt': timestamp,
      }).then((_) {
        Get.snackbar('Success', 'Note updated successfully');
      }).catchError((error) {
        Get.snackbar('Error', 'Failed to update note: $error');
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.document == null ? 'Create Note' : 'Edit Note'),
        actions: [
          TextButton(
            onPressed: () {
              Get.back();
            },
            child: Text('Cancel', style: TextStyle(color: Colors.white)),
          ),
          TextButton(
            onPressed: _saveNote,
            child: Text('Save', style: TextStyle(color: Colors.white)),
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: TextField(
          decoration: InputDecoration(labelText: 'Note Title'),
          onChanged: (value) {
            setState(() {
              title = value;
            });
          },
          controller: TextEditingController(text: title),
        ),
      ),
    );
  }
}