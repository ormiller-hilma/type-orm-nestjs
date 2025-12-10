import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Chapter } from "./chapters.entity";
import { Student } from "./student.entity";

@Entity()
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, (student) => student.id)
  student: Student;

  @ManyToOne(() => Chapter, (chapter) => chapter.id)
  chapter: Chapter;

  constructor() {}
}
