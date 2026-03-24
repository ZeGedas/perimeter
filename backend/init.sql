-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 12, 2026 at 09:06 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `test_pvp1`
--

-- --------------------------------------------------------

--
-- Table structure for table `dronas`
--

CREATE TABLE `dronas` (
  `dronoID` int(11) NOT NULL,
  `modelis` varchar(100) DEFAULT NULL,
  `baterijos_lygis` int(11) DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  `fk_dronoBusena` int(11) NOT NULL,
  `fk_naudotojas` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `drono_busena`
--

CREATE TABLE `drono_busena` (
  `id_dronoBusena` int(11) NOT NULL,
  `name` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `drono_busena`
--

INSERT INTO `drono_busena` (`id_dronoBusena`, `name`) VALUES
(1, 'aktyvus'),
(2, 'miega'),
(3, 'patruliuoja'),
(4, 'kraunasi');

-- --------------------------------------------------------

--
-- Table structure for table `ivykis`
--

CREATE TABLE `ivykis` (
  `ivykioID` int(11) NOT NULL,
  `pradzios_laikas` datetime DEFAULT NULL,
  `pabaigos_laikas` datetime DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  `fk_sensorius` int(11) NOT NULL,
  `fk_dronas` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `naudotojas`
--

CREATE TABLE `naudotojas` (
  `vartotojoID` int(11) NOT NULL,
  `vardas` varchar(100) DEFAULT NULL,
  `pavarde` varchar(100) DEFAULT NULL,
  `el_pastas` varchar(255) DEFAULT NULL,
  `slaptazodis` varchar(255) DEFAULT NULL,
  `tel_numeris` varchar(50) DEFAULT NULL,
  `fk_role` int(11) NOT NULL,
  `fk_teritorija` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pranesimas`
--

CREATE TABLE `pranesimas` (
  `pranesimoID` int(11) NOT NULL,
  `issiuntimo_laikas` datetime DEFAULT NULL,
  `aprasymas` text DEFAULT NULL,
  `siuntimas` tinyint(1) DEFAULT NULL,
  `fk_ivykis` int(11) NOT NULL,
  `fk_naudotojas` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `role`
--

CREATE TABLE `role` (
  `id_role` int(11) NOT NULL,
  `name` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `role`
--

INSERT INTO `role` (`id_role`, `name`) VALUES
(1, 'vartotojas'),
(2, 'administratorius');

-- --------------------------------------------------------

--
-- Table structure for table `sensorius`
--

CREATE TABLE `sensorius` (
  `daviklioID` int(11) NOT NULL,
  `tipas` varchar(50) DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  `fk_statusas` int(11) NOT NULL,
  `fk_teritorija` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `statusas`
--

CREATE TABLE `statusas` (
  `id_statusas` int(11) NOT NULL,
  `name` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `statusas`
--

INSERT INTO `statusas` (`id_statusas`, `name`) VALUES
(1, 'aktyvus'),
(2, 'suzadintas'),
(3, 'neveikia');

-- --------------------------------------------------------

--
-- Table structure for table `teritorija`
--

CREATE TABLE `teritorija` (
  `teritorijosID` int(11) NOT NULL,
  `pavadinimas` varchar(255) DEFAULT NULL,
  `plotas` double DEFAULT NULL,
  `perimetro_ilgis` double DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `vaizdo_irasas`
--

CREATE TABLE `vaizdo_irasas` (
  `irasolD` int(11) NOT NULL,
  `pradzios_laikas` datetime DEFAULT NULL,
  `pabaigos_laikas` datetime DEFAULT NULL,
  `trukme` varchar(50) DEFAULT NULL,
  `nuoroda` varchar(255) DEFAULT NULL,
  `tech_parametrai` varchar(255) DEFAULT NULL,
  `fk_naudotojas` int(11) DEFAULT NULL,
  `fk_dronas` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `dronas`
--
ALTER TABLE `dronas`
  ADD PRIMARY KEY (`dronoID`),
  ADD KEY `fk_dronoBusena` (`fk_dronoBusena`),
  ADD KEY `fk_naudotojas` (`fk_naudotojas`);

--
-- Indexes for table `drono_busena`
--
ALTER TABLE `drono_busena`
  ADD PRIMARY KEY (`id_dronoBusena`);

--
-- Indexes for table `ivykis`
--
ALTER TABLE `ivykis`
  ADD PRIMARY KEY (`ivykioID`),
  ADD KEY `fk_sensorius` (`fk_sensorius`),
  ADD KEY `fk_dronas` (`fk_dronas`);

--
-- Indexes for table `naudotojas`
--
ALTER TABLE `naudotojas`
  ADD PRIMARY KEY (`vartotojoID`),
  ADD KEY `fk_role` (`fk_role`),
  ADD KEY `fk_teritorija` (`fk_teritorija`);

--
-- Indexes for table `pranesimas`
--
ALTER TABLE `pranesimas`
  ADD PRIMARY KEY (`pranesimoID`),
  ADD KEY `fk_ivykis` (`fk_ivykis`),
  ADD KEY `fk_naudotojas` (`fk_naudotojas`);

--
-- Indexes for table `role`
--
ALTER TABLE `role`
  ADD PRIMARY KEY (`id_role`);

--
-- Indexes for table `sensorius`
--
ALTER TABLE `sensorius`
  ADD PRIMARY KEY (`daviklioID`),
  ADD KEY `fk_statusas` (`fk_statusas`),
  ADD KEY `fk_teritorija` (`fk_teritorija`);

--
-- Indexes for table `statusas`
--
ALTER TABLE `statusas`
  ADD PRIMARY KEY (`id_statusas`);

--
-- Indexes for table `teritorija`
--
ALTER TABLE `teritorija`
  ADD PRIMARY KEY (`teritorijosID`);

--
-- Indexes for table `vaizdo_irasas`
--
ALTER TABLE `vaizdo_irasas`
  ADD PRIMARY KEY (`irasolD`),
  ADD KEY `fk_naudotojas` (`fk_naudotojas`),
  ADD KEY `fk_dronas` (`fk_dronas`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `dronas`
--
ALTER TABLE `dronas`
  ADD CONSTRAINT `dronas_ibfk_1` FOREIGN KEY (`fk_dronoBusena`) REFERENCES `drono_busena` (`id_dronoBusena`),
  ADD CONSTRAINT `dronas_ibfk_2` FOREIGN KEY (`fk_naudotojas`) REFERENCES `naudotojas` (`vartotojoID`);

--
-- Constraints for table `ivykis`
--
ALTER TABLE `ivykis`
  ADD CONSTRAINT `ivykis_ibfk_1` FOREIGN KEY (`fk_sensorius`) REFERENCES `sensorius` (`daviklioID`),
  ADD CONSTRAINT `ivykis_ibfk_2` FOREIGN KEY (`fk_dronas`) REFERENCES `dronas` (`dronoID`);

--
-- Constraints for table `naudotojas`
--
ALTER TABLE `naudotojas`
  ADD CONSTRAINT `naudotojas_ibfk_1` FOREIGN KEY (`fk_role`) REFERENCES `role` (`id_role`),
  ADD CONSTRAINT `naudotojas_ibfk_2` FOREIGN KEY (`fk_teritorija`) REFERENCES `teritorija` (`teritorijosID`);

--
-- Constraints for table `pranesimas`
--
ALTER TABLE `pranesimas`
  ADD CONSTRAINT `pranesimas_ibfk_1` FOREIGN KEY (`fk_ivykis`) REFERENCES `ivykis` (`ivykioID`),
  ADD CONSTRAINT `pranesimas_ibfk_2` FOREIGN KEY (`fk_naudotojas`) REFERENCES `naudotojas` (`vartotojoID`);

--
-- Constraints for table `sensorius`
--
ALTER TABLE `sensorius`
  ADD CONSTRAINT `sensorius_ibfk_1` FOREIGN KEY (`fk_statusas`) REFERENCES `statusas` (`id_statusas`),
  ADD CONSTRAINT `sensorius_ibfk_2` FOREIGN KEY (`fk_teritorija`) REFERENCES `teritorija` (`teritorijosID`);

--
-- Constraints for table `vaizdo_irasas`
--
ALTER TABLE `vaizdo_irasas`
  ADD CONSTRAINT `vaizdo_irasas_ibfk_1` FOREIGN KEY (`fk_naudotojas`) REFERENCES `naudotojas` (`vartotojoID`),
  ADD CONSTRAINT `vaizdo_irasas_ibfk_2` FOREIGN KEY (`fk_dronas`) REFERENCES `dronas` (`dronoID`);

INSERT INTO `naudotojas` (`vardas`, `pavarde`, `el_pastas`, `slaptazodis`, `fk_role`) 
VALUES ('admin', 'admin', 'admin@gmail.com', 'slaptazodis123', 2);


COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;