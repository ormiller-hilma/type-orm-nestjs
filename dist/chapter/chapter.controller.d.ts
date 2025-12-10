import { NewChapterWithLessonsDto } from "./chapter.dto";
import { ChapterService } from "./chapter.service";
export declare class ChapterController {
    private readonly chapterService;
    constructor(chapterService: ChapterService);
    postNewChapterWithLessons(newChapterWithLessons: NewChapterWithLessonsDto): void;
    deleteChapter(id: number): void;
}
