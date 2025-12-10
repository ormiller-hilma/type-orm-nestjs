import { Injectable } from "@nestjs/common";
import { NewStudentDto } from "./student.dto";
import { Repository } from "typeorm";
import { Student } from "src/entities/student.entity";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>
  ) {}

  readAll() {
    throw new Error("TODO");
  }

  readAllNonOmnivores() {
    throw new Error("TODO");
  }

  readOneById(id: number) {
    throw new Error("TODO");
  }

  create(student: NewStudentDto) {
    return this.studentRepository.save(student);
  }

  delete(id: number) {
    throw new Error("TODO");
  }
}
