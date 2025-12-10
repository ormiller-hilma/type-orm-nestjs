import { Lesson } from "./lesson.entity";
export declare class Chapter {
    id: number;
    title: string;
    description: string;
    lessons: Lesson[];
    constructor();
}
