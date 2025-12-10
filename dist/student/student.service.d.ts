import { NewStudentDto } from "./student.dto";
import { Repository } from "typeorm";
import { Student } from "src/entities/student.entity";
export declare class StudentService {
    private studentRepository;
    constructor(studentRepository: Repository<Student>);
    readAll(): void;
    readAllNonOmnivores(): void;
    readOneById(id: number): void;
    create(student: NewStudentDto): Promise<NewStudentDto & Student>;
    delete(id: number): void;
}
