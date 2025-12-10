export declare class NewLessonDto {
    title: string;
    description: string;
}
export declare class NewChapterWithLessonsDto {
    title: string;
    description: string;
    lessons: NewLessonDto[];
}
