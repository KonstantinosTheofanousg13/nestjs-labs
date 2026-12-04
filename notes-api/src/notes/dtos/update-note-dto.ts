import { CreateNoteDto } from './create-note-dto.js';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateNoteDto extends PartialType(CreateNoteDto){

}