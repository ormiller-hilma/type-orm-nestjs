import { Module } from "@nestjs/common";
import { StudentModule } from "./student/student.module";
import { LessonModule } from "./lesson/lesson.module";
import { ChapterModule } from "./chapter/chapter.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Student } from "./entities/student.entity";
import { Lesson } from "./entities/lesson.entity";
import { Chapter } from "./entities/chapters.entity";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: "localhost",
      port: 3306,
      username: "root",
      password: "z10mz10m",
      database: "shlomo_school_db",
      entities: [Student, Lesson, Chapter],
      synchronize: true,
    }),
    StudentModule,
    LessonModule,
    ChapterModule,
  ],
})
export class AppModule {}
