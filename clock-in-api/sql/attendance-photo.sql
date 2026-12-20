ALTER TABLE attendances
    ADD COLUMN photo_data MEDIUMBLOB NULL,
    ADD COLUMN photo_mime_type VARCHAR(32) NULL;
