import { DietaryPreference } from "src/student/student.dto";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Lesson } from "./lesson.entity";

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  age: number;

  @OneToMany(() => Lesson, (lesson) => lesson.student)
  lessons: Lesson[];

  @Column({ default: DietaryPreference.OMNIVORE })
  dietaryPreference?: DietaryPreference;

  constructor() {}
}
