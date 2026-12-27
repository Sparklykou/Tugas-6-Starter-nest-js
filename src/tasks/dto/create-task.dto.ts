import { IsBoolean, IsDateString, IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import { Priority } from '../task.entity';
export class CreateTaskDto {
  @IsString() @MinLength(1) title: string;
  @IsString() description: string;
  @IsDateString() dueDate: string;
  @IsIn(['low', 'medium', 'high']) priority: Priority;
  @IsOptional() @IsBoolean() done?: boolean;
}
