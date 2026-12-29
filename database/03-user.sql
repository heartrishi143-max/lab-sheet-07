-- Replace the placeholder password before running this script.
-- Do not commit a real password.
CREATE USER 'results_app'@'127.0.0.1'
  IDENTIFIED BY 'REPLACE_WITH_YOUR_PASSWORD';

GRANT SELECT, INSERT, UPDATE, DELETE
  ON icst_results.*
  TO 'results_app'@'127.0.0.1';
