package src.components;

import 'package:flutter/material.dart';
import 'package:your_project/database.dart';

class UpdateNote extends StatefulWidget {
  final String documentId;
  final Note note;

  UpdateNote({required this.documentId, required this.note});

  @override
  _UpdateNoteState createState() => _UpdateNoteState();
}

class _UpdateNoteState extends State<UpdateNote> {
  final _formKey = GlobalKey<FormState>();
  late String _title;
  late String _content;
  String _message = '';

  @override
  void initState() {
    super.initState();
    _title = widget.note.title;
    _content = widget.note.content;
  }

  void _updateNote() async {
    if (_formKey.currentState!.validate()) {
      _formKey.currentState!.save();
      try {
        await Database.updateNoteById(widget.documentId, Note(title: _title, content: _content));
        setState(() {
          _message = 'Note updated successfully!';
        });
      } catch (e) {
        setState(() {
          _message = 'Error updating note: $e';
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(
                initialValue: _title,
                decoration: InputDecoration(labelText: 'Title'),
                onSaved: (value) => _title = value!,
                validator: (value) => value!.isEmpty ? 'Please enter a title' : null,
              ),
              TextFormField(
                initialValue: _content,
                decoration: InputDecoration(labelText: 'Content'),
                onSaved: (value) => _content = value!,
                validator: (value) => value!.isEmpty ? 'Please enter content' : null,
              ),
              ElevatedButton(
                onPressed: _updateNote,
                child: Text('Update Note'),
              ),
              Text(_message),
            ],
          ),
        ),
      ],
    );
  }
}