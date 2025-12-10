import { NewStudentDto } from "./student.dto";
import { StudentService } from "./student.service";
export declare class StudentController {
    private readonly studentService;
    constructor(studentService: StudentService);
    getAllStudents(): void;
    getAllNonOmnivores(): void;
    getStudentById(id: number): void;
    postNewStudent(newStudent: NewStudentDto): Promise<NewStudentDto & import("../entities/student.entity").Student>;
    deleteStudent(id: number): void;
}
