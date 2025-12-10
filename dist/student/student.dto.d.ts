export declare enum DietaryPreference {
    VEGAN = "vegan",
    VEGETARIAN = "vegetarian",
    OMNIVORE = "omnivore"
}
export declare class NewStudentDto {
    firstName: string;
    lastName: string;
    age: number;
    dietaryPreference?: DietaryPreference;
}
