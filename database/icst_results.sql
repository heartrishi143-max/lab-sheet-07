-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 29, 2026 at 11:04 AM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `icst_results`
--

-- --------------------------------------------------------

--
-- Table structure for table `modules`
--

CREATE TABLE `modules` (
  `code` varchar(10) NOT NULL,
  `title` varchar(100) NOT NULL,
  `credits` tinyint(3) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `modules`
--

INSERT INTO `modules` (`code`, `title`, `credits`) VALUES
('HDIT 12103', 'Website Design and Development', 15),
('HDIT 12104', 'Database Systems', 15),
('HDIT 12105', 'Networking', 15),
('HDIT 12106', 'Web Security', 15);

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(50) NOT NULL,
  `marks` tinyint(3) UNSIGNED NOT NULL CHECK (`marks` <= 100),
  `module_code` varchar(10) NOT NULL DEFAULT 'HDIT 12103',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `name`, `marks`, `module_code`, `created_at`) VALUES
(1, 'Nimali', 78, 'HDIT 12103', '2026-12-29 06:30:23'),
(2, 'Kavin', 64, 'HDIT 12106', '2026-12-29 06:30:23'),
(3, 'Fathima', 91, 'HDIT 12103', '2026-12-29 06:30:23'),
(4, 'Test Student', 0, 'HDIT 12103', '2026-12-29 06:34:48'),
(7, 'Rishaf', 85, 'HDIT 12103', '2026-12-29 09:42:11'),
(8, 'Halith', 35, 'HDIT 12103', '2026-12-29 09:42:38'),
(9, 'Rifan', 95, 'HDIT 12103', '2026-12-29 09:49:58');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `modules`
--
ALTER TABLE `modules`
  ADD PRIMARY KEY (`code`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD KEY `module_code` (`module_code`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `students_ibfk_1` FOREIGN KEY (`module_code`) REFERENCES `modules` (`code`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
