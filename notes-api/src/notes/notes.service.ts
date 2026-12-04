import { Injectable, NotFoundException } from '@nestjs/common';
import { Note } from './note.entity.js';
import { CreateNoteDto } from './dtos/create-note-dto.js';
import { randomUUID } from 'node:crypto';
import { UpdateNoteDto } from './dtos/update-note-dto.js';

@Injectable()
export class NoteService {
  private notes: Note[] = [];

  create(createNoteDto: CreateNoteDto) {
    const now = new Date();
    const note: Note = {
      id: randomUUID(),
      title: createNoteDto.title,
      content: createNoteDto.content ?? '',
      createdAt: now,
      updatedAt: now,
    };
    this.notes.push(note);
    return note;
  }

  findAll(): Note[] {
    return [...this.notes];
  }

  findOne(id: string) {
    const note = this.notes.find((note) => note.id === id);
    if (!note) {
      throw new NotFoundException(`Note with id ${id} not found`);
    }
    return note;
  }

  update(id: string, updateNoteDto: UpdateNoteDto) {
    const note = this.findOne(id);
    note.content = updateNoteDto.content ?? note.content;
    note.title = updateNoteDto.title ?? note.title;
    note.updatedAt = new Date();
    return note;
  }

  remove(id: string) {
    const note = this.findOne(id);
    this.notes = this.notes.filter((n) => n.id !== note.id);
  }
}
