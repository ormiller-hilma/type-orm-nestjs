"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const student_module_1 = require("./student/student.module");
const lesson_module_1 = require("./lesson/lesson.module");
const chapter_module_1 = require("./chapter/chapter.module");
const typeorm_1 = require("@nestjs/typeorm");
const student_entity_1 = require("./entities/student.entity");
const lesson_entity_1 = require("./entities/lesson.entity");
const chapters_entity_1 = require("./entities/chapters.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: "mysql",
                host: "localhost",
                port: 3306,
                username: "root",
                password: "z10mz10m",
                database: "shlomo_school_db",
                entities: [student_entity_1.Student, lesson_entity_1.Lesson, chapters_entity_1.Chapter],
                synchronize: true,
            }),
            student_module_1.StudentModule,
            lesson_module_1.LessonModule,
            chapter_module_1.ChapterModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map