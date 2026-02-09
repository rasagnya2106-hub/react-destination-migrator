package models;

export class Note {
    id: string;
    title: string;
    content: string;

    constructor(id: string, title: string, content: string) {
        this.id = id;
        this.title = title;
        this.content = content;
    }

    static fromJson(json: any): Note {
        return new Note(json.id, json.title, json.content);
    }

    toJson(): any {
        return {
            id: this.id,
            title: this.title,
            content: this.content
        };
    }
}