import { DietaryPreference } from "src/student/student.dto";
import { Lesson } from "./lesson.entity";
export declare class Student {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    lessons: Lesson[];
    dietaryPreference?: DietaryPreference;
    constructor();
}
