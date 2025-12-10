import { StudentLessonDto } from "./lesson.dto";
import { LessonService } from "./lesson.service";
export declare class LessonController {
    private readonly lessonService;
    constructor(lessonService: LessonService);
    getCountOfLessonsInChapter(chapterId: number): void;
    getAllLessonsForStudent(studentId: number): void;
    deleteLesson(id: number): void;
    addStudentToLesson({ studentId, lessonId }: StudentLessonDto): void;
    removeStudentFromLesson({ studentId, lessonId }: StudentLessonDto): void;
}
