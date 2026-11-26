-- Run once in phpMyAdmin (database newtri_certs > SQL tab)
ALTER TABLE student_contacts
  ADD COLUMN email_sent_at DATETIME NULL,
  ADD COLUMN wa_sent_at DATETIME NULL,
  ADD COLUMN send_error VARCHAR(255) NULL;
