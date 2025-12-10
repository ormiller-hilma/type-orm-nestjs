import { Chapter } from "./chapters.entity";
import { Student } from "./student.entity";
export declare class Lesson {
    id: number;
    student: Student;
    chapter: Chapter;
    constructor();
}
