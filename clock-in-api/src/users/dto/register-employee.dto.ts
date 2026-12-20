import {
    IsString,
    IsEmail,
    IsDateString,
    Length,
    MaxLength,
    Matches
} from 'class-validator';

export class RegisterEmployeeDto {

    @IsString()
    @Length(1, 120)
    @Matches(/\S/)
    name!: string;

    @IsEmail()
    @MaxLength(254)
    email!: string;

    @IsString()
    @Length(8, 128)
    password!: string;

    @IsDateString({ strict: true })
    @Matches(/^\d{4}-\d{2}-\d{2}$/)
    birthDate!: string;

    @IsString()
    @Length(1, 100)
    @Matches(/\S/)
    division!: string;

    @IsString()
    @Length(1, 100)
    @Matches(/\S/)
    position!: string;

    @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
    workStart!: string;

    @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
    workEnd!: string;
}