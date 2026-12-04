import { IsInt, IsPositive } from 'class-validator';

export class AmountDto {
  @IsPositive()
  @IsInt()
  amount: number;
}
