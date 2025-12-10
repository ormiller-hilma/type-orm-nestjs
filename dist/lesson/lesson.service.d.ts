export declare class LessonService {
    readCountByChapterId(chapterId: number): void;
    readAllByStudentId(studentId: number): void;
    delete(id: number): void;
    updateAddStudentToLesson(studentId: number, lessonId: number): void;
    updateRemoveStudentFromLesson(studentId: number, lessonId: number): void;
}
