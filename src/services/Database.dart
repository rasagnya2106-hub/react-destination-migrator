package services;

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';

class Database {
  static User? user = FirebaseAuth.instance.currentUser;
  static CollectionReference<Note> notesRef = FirebaseFirestore.instance
      .collection('users')
      .doc(user?.uid)
      .collection('notes')
      .withConverter<Note>(
        fromFirestore: (snapshot, _) => Note.fromJson(snapshot.data()!),
        toFirestore: (note, _) => note.toJson(),
      );
  static Stream<QuerySnapshot<Note>> notes = notesRef.snapshots();

  static void updateNoteref(String uid) {
    user = FirebaseAuth.instance.currentUser;
    notesRef = FirebaseFirestore.instance
        .collection('users')
        .doc(uid)
        .collection('notes')
        .withConverter<Note>(
          fromFirestore: (snapshot, _) => Note.fromJson(snapshot.data()!),
          toFirestore: (note, _) => note.toJson(),
        );
  }

  static Future<void> addNote(Note data, BuildContext context) async {
    try {
      await notesRef.add(data);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Note added successfully')),
      );
    } catch (e) {
      print('Error adding note: $e');
    }
  }

  static Future<void> deleteNoteById(String documentId) async {
    try {
      await notesRef.doc(documentId).delete();
      print('Note deleted successfully');
    } catch (e) {
      print('Error deleting note: $e');
    }
  }

  static Future<void> updateNoteById(String documentId, Note note) async {
    try {
      await notesRef.doc(documentId).set(note);
      print('Note updated successfully');
    } catch (e) {
      print('Error updating note: $e');
    }
  }
}

class Note {
  String title;
  String content;

  Note({
    required this.title,
    required this.content,
  });

  factory Note.fromJson(Map<String, dynamic> json) {
    return Note(
      title: json['title'],
      content: json['content'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'title': title,
      'content': content,
    };
  }
}