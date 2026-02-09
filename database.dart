package your.package.name;

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

class Database {
  static User? user = FirebaseAuth.instance.currentUser;

  static Future<void> addNote(Map<String, dynamic> noteData) async {
    try {
      await FirebaseFirestore.instance.collection('notes').add(noteData);
    } catch (e) {
      print('Error adding note: $e');
    }
  }

  static Future<void> deleteNoteById(String noteId) async {
    try {
      await FirebaseFirestore.instance.collection('notes').doc(noteId).delete();
    } catch (e) {
      print('Error deleting note: $e');
    }
  }

  static Future<void> updateNoteById(String noteId, Map<String, dynamic> updatedData) async {
    try {
      await FirebaseFirestore.instance.collection('notes').doc(noteId).update(updatedData);
    } catch (e) {
      print('Error updating note: $e');
    }
  }
}