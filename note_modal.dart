package note_modal;

import 'dart:convert';

class Note {
  String title;
  String uid;
  DateTime dateTime;

  Note({
    required this.title,
    required this.uid,
    required this.dateTime,
  });

  factory Note.fromJson(Map<String, dynamic> json) {
    return Note(
      title: json['title'],
      uid: json['uid'],
      dateTime: DateTime.parse(json['dateTime']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'title': title,
      'uid': uid,
      'dateTime': dateTime.toIso8601String(),
    };
  }
}