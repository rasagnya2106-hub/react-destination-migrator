package your.package.name;

import 'package:flutter/material.dart';
import 'package:your_database_package/your_database.dart';

class CreateNote extends StatefulWidget {
  final String? noteId;

  CreateNote({this.noteId});

  @override
  _CreateNoteState createState() => _CreateNoteState();
}

class _CreateNoteState extends State<CreateNote> {
  final _formKey = GlobalKey<FormState>();
  final TextEditingController _titleController = TextEditingController();
  bool _isUpdating = false;

  @override
  void initState() {
    super.initState();
    if (widget.noteId != null) {
      _isUpdating = true;
      _loadNote();
    }
  }

  void _loadNote() async {
    var note = await Database.getNoteById(widget.noteId!);
    _titleController.text = note.title;
  }

  void _submitForm() async {
    if (_formKey.currentState!.validate()) {
      String title = _titleController.text;
      try {
        if (_isUpdating) {
          await Database.updateNote(widget.noteId!, title);
        } else {
          await Database.addNote(title);
        }
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Note saved successfully')));
        Navigator.pop(context);
      } catch (e) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Error saving note')));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(_isUpdating ? 'Update Note' : 'Add Note'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(
                controller: _titleController,
                decoration: InputDecoration(labelText: 'Note Title'),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Please enter a title';
                  }
                  return null;
                },
              ),
              SizedBox(height: 20),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  ElevatedButton(
                    onPressed: _submitForm,
                    child: Text(_isUpdating ? 'Update' : 'Add'),
                  ),
                  TextButton(
                    onPressed: () => Navigator.pop(context),
                    child: Text('Cancel'),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}