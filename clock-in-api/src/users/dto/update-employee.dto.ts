import {
    IsString,
    IsEmail,
    IsDateString,
    Length,
    MaxLength,
    Matches,
    ValidateIf
} from 'class-validator';

export class UpdateEmployeeDto {

    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @Length(1, 120)
    @Matches(/\S/)
    name?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsEmail()
    @MaxLength(254)
    email?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @Length(8, 128)
    password?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsDateString({ strict: true })
    @Matches(/^\d{4}-\d{2}-\d{2}$/)
    birthDate?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @Length(1, 100)
    @Matches(/\S/)
    division?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @Length(1, 100)
    @Matches(/\S/)
    position?: string;

    @ValidateIf((_, value) => value !== undefined)
    @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
    workStart?: string;

    @ValidateIf((_, value) => value !== undefined)
    @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
    workEnd?: string;
}
