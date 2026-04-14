SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE DATABASE IF NOT EXISTS `test_pvp1`;
USE `test_pvp1`;


CREATE TABLE `role` (
  `id_role` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(20) NOT NULL,
  PRIMARY KEY (`id_role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `role` (`id_role`, `name`) VALUES
(1, 'vartotojas'),
(2, 'administratorius');

CREATE TABLE `drono_busena` (
  `id_dronoBusena` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(20) NOT NULL,
  PRIMARY KEY (`id_dronoBusena`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `drono_busena` (`id_dronoBusena`, `name`) VALUES
(1, 'aktyvus'),
(2, 'miega'),
(3, 'patruliuoja'),
(4, 'kraunasi');

CREATE TABLE `statusas` (
  `id_statusas` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(20) NOT NULL,
  PRIMARY KEY (`id_statusas`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `statusas` (`id_statusas`, `name`) VALUES
(1, 'aktyvus'),
(2, 'suzadintas'),
(3, 'neveikia');

CREATE TABLE `teritorija` (
  `teritorijosID` int(11) NOT NULL AUTO_INCREMENT,
  `pavadinimas` varchar(255) DEFAULT NULL,
  `plotas` double DEFAULT NULL,
  `perimetro_ilgis` double DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`teritorijosID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE `naudotojas` (
  `vartotojoID` int(11) NOT NULL AUTO_INCREMENT,
  `vardas` varchar(100) DEFAULT NULL,
  `pavarde` varchar(100) DEFAULT NULL,
  `el_pastas` varchar(255) UNIQUE NOT NULL,
  `slaptazodis` varchar(255) DEFAULT NULL,
  `tel_numeris` varchar(50) DEFAULT NULL,
  `fk_role` int(11) NOT NULL,
  `fk_teritorija` int(11) DEFAULT NULL,
  PRIMARY KEY (`vartotojoID`),
  KEY `fk_role` (`fk_role`),
  KEY `fk_teritorija` (`fk_teritorija`),
  CONSTRAINT `naudotojas_ibfk_1` FOREIGN KEY (`fk_role`) REFERENCES `role` (`id_role`),
  CONSTRAINT `naudotojas_ibfk_2` FOREIGN KEY (`fk_teritorija`) REFERENCES `teritorija` (`teritorijosID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `naudotojas` (`vardas`, `pavarde`, `el_pastas`, `slaptazodis`, `fk_role`) 
VALUES ('admin', 'admin', 'admin@gmail.com', 'slaptazodis123', 2);

ALTER TABLE naudotojas
ADD COLUMN resetPasswordToken VARCHAR(255) NULL,
ADD COLUMN resetPasswordExpires DATETIME NULL;

CREATE TABLE `dronas` (
  `dronoID` int(11) NOT NULL AUTO_INCREMENT,
  `modelis` varchar(100) DEFAULT NULL,
  `baterijos_lygis` int(11) DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  `fk_dronoBusena` int(11) NOT NULL,
  `fk_naudotojas` int(11) DEFAULT NULL,
  PRIMARY KEY (`dronoID`),
  KEY `fk_dronoBusena` (`fk_dronoBusena`),
  KEY `fk_naudotojas` (`fk_naudotojas`),
  CONSTRAINT `dronas_ibfk_1` FOREIGN KEY (`fk_dronoBusena`) REFERENCES `drono_busena` (`id_dronoBusena`),
  CONSTRAINT `dronas_ibfk_2` FOREIGN KEY (`fk_naudotojas`) REFERENCES `naudotojas` (`vartotojoID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `sensorius` (
  `daviklioID` int(11) NOT NULL AUTO_INCREMENT,
  `tipas` varchar(50) DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  `fk_statusas` int(11) NOT NULL,
  `fk_teritorija` int(11) NOT NULL,
  PRIMARY KEY (`daviklioID`),
  KEY `fk_statusas` (`fk_statusas`),
  KEY `fk_teritorija` (`fk_teritorija`),
  CONSTRAINT `sensorius_ibfk_1` FOREIGN KEY (`fk_statusas`) REFERENCES `statusas` (`id_statusas`),
  CONSTRAINT `sensorius_ibfk_2` FOREIGN KEY (`fk_teritorija`) REFERENCES `teritorija` (`teritorijosID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE `ivykis` (
  `ivykioID` int(11) NOT NULL AUTO_INCREMENT,
  `pradzios_laikas` datetime DEFAULT NULL,
  `pabaigos_laikas` datetime DEFAULT NULL,
  `koordinates` varchar(255) DEFAULT NULL,
  `fk_sensorius` int(11) NOT NULL,
  `fk_dronas` int(11) DEFAULT NULL,
  PRIMARY KEY (`ivykioID`),
  KEY `fk_sensorius` (`fk_sensorius`),
  KEY `fk_dronas` (`fk_dronas`),
  CONSTRAINT `ivykis_ibfk_1` FOREIGN KEY (`fk_sensorius`) REFERENCES `sensorius` (`daviklioID`),
  CONSTRAINT `ivykis_ibfk_2` FOREIGN KEY (`fk_dronas`) REFERENCES `dronas` (`dronoID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `pranesimas` (
  `pranesimoID` int(11) NOT NULL AUTO_INCREMENT,
  `issiuntimo_laikas` datetime DEFAULT NULL,
  `aprasymas` text DEFAULT NULL,
  `siuntimas` tinyint(1) DEFAULT NULL,
  `fk_ivykis` int(11) NOT NULL,
  `fk_naudotojas` int(11) NOT NULL,
  PRIMARY KEY (`pranesimoID`),
  KEY `fk_ivykis` (`fk_ivykis`),
  KEY `fk_naudotojas` (`fk_naudotojas`),
  CONSTRAINT `pranesimas_ibfk_1` FOREIGN KEY (`fk_ivykis`) REFERENCES `ivykis` (`ivykioID`),
  CONSTRAINT `pranesimas_ibfk_2` FOREIGN KEY (`fk_naudotojas`) REFERENCES `naudotojas` (`vartotojoID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `vaizdo_irasas` (
  `irasolD` int(11) NOT NULL AUTO_INCREMENT,
  `pradzios_laikas` datetime DEFAULT NULL,
  `pabaigos_laikas` datetime DEFAULT NULL,
  `trukme` varchar(50) DEFAULT NULL,
  `nuoroda` varchar(255) DEFAULT NULL,
  `tech_parametrai` varchar(255) DEFAULT NULL,
  `fk_naudotojas` int(11) DEFAULT NULL,
  `fk_dronas` int(11) NOT NULL,
  PRIMARY KEY (`irasolD`),
  KEY `fk_naudotojas` (`fk_naudotojas`),
  KEY `fk_dronas` (`fk_dronas`),
  CONSTRAINT `vaizdo_irasas_ibfk_1` FOREIGN KEY (`fk_naudotojas`) REFERENCES `naudotojas` (`vartotojoID`),
  CONSTRAINT `vaizdo_irasas_ibfk_2` FOREIGN KEY (`fk_dronas`) REFERENCES `dronas` (`dronoID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `email_recipient` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'Stebėtojas',
  `isActive` TINYINT(1) NOT NULL DEFAULT 1,
  `fk_naudotojas` INT NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UQ_email_recipient_user_email` (`fk_naudotojas`, `email`),
  CONSTRAINT `FK_email_recipient_naudotojas`
    FOREIGN KEY (`fk_naudotojas`)
    REFERENCES `naudotojas` (`vartotojoID`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

COMMIT;