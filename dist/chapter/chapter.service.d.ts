import { NewChapterWithLessonsDto } from "./chapter.dto";
export declare class ChapterService {
    createWithLessons(newChapterWithLessons: NewChapterWithLessonsDto): void;
    delete(id: number): void;
}
