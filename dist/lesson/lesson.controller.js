"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LessonController = void 0;
const common_1 = require("@nestjs/common");
const lesson_dto_1 = require("./lesson.dto");
const lesson_service_1 = require("./lesson.service");
let LessonController = class LessonController {
    constructor(lessonService) {
        this.lessonService = lessonService;
    }
    getCountOfLessonsInChapter(chapterId) {
        return this.lessonService.readCountByChapterId(chapterId);
    }
    getAllLessonsForStudent(studentId) {
        return this.lessonService.readAllByStudentId(studentId);
    }
    deleteLesson(id) {
        return this.lessonService.delete(id);
    }
    addStudentToLesson({ studentId, lessonId }) {
        return this.lessonService.updateAddStudentToLesson(studentId, lessonId);
    }
    removeStudentFromLesson({ studentId, lessonId }) {
        return this.lessonService.updateRemoveStudentFromLesson(studentId, lessonId);
    }
};
exports.LessonController = LessonController;
__decorate([
    (0, common_1.Get)("count/:chapterId"),
    __param(0, (0, common_1.Param)("chapterId", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LessonController.prototype, "getCountOfLessonsInChapter", null);
__decorate([
    (0, common_1.Get)(":studentId"),
    __param(0, (0, common_1.Param)("studentId", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LessonController.prototype, "getAllLessonsForStudent", null);
__decorate([
    (0, common_1.Delete)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LessonController.prototype, "deleteLesson", null);
__decorate([
    (0, common_1.Put)("add-student"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [lesson_dto_1.StudentLessonDto]),
    __metadata("design:returntype", void 0)
], LessonController.prototype, "addStudentToLesson", null);
__decorate([
    (0, common_1.Put)("remove-student"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [lesson_dto_1.StudentLessonDto]),
    __metadata("design:returntype", void 0)
], LessonController.prototype, "removeStudentFromLesson", null);
exports.LessonController = LessonController = __decorate([
    (0, common_1.Controller)("lesson"),
    __metadata("design:paramtypes", [lesson_service_1.LessonService])
], LessonController);
//# sourceMappingURL=lesson.controller.js.map