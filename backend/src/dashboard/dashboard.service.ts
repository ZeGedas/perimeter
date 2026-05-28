import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(private readonly dataSource: DataSource) {}

  async getSummary(userId: number) {
    // 1. Aktyvūs įvykiai
    const activeEventsRows = await this.dataSource.query(
      `SELECT COUNT(*) as count 
       FROM ivykis i
       JOIN sensorius s ON i.fk_sensorius = s.daviklioID
       JOIN teritorija t ON s.fk_teritorija = t.teritorijosID
       WHERE i.pabaigos_laikas IS NULL AND t.fk_naudotojas = ?`,
      [userId],
    );

    // 2. Aktyvūs sensoriai
    const activeSensorsRows = await this.dataSource.query(
      `SELECT COUNT(*) AS count
       FROM sensorius s
       INNER JOIN statusas st ON st.id_statusas = s.fk_statusas
       INNER JOIN teritorija t ON s.fk_teritorija = t.teritorijosID
       WHERE st.name = 'aktyvus' AND t.fk_naudotojas = ?`,
      [userId],
    );

    // 3. Teritorijų kiekis
    const territoryCountRows = await this.dataSource.query(
      `SELECT COUNT(*) AS count
       FROM teritorija
       WHERE fk_naudotojas = ?`,
      [userId],
    );

    // 4. Naujausi įvykiai
    const latestEvents = await this.dataSource.query(
      `SELECT i.ivykioID AS id, COALESCE(s.pavadinimas, 'Sensoriaus suveikimas') AS type,
              COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS territory, i.pradzios_laikas AS time
       FROM ivykis i
       INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
       INNER JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
       WHERE t.fk_naudotojas = ?
       ORDER BY i.pradzios_laikas DESC LIMIT 5`,
      [userId],
    );

    // 5. Sensorių sąrašas
    const sensors = await this.dataSource.query(
      `SELECT s.daviklioID AS id, s.pavadinimas AS name, t.pavadinimas AS location, s.baterija AS battery,
              COALESCE(st.name, 'neveikia') AS status, s.top, s.left
       FROM sensorius s
       LEFT JOIN statusas st ON st.id_statusas = s.fk_statusas
       LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
       WHERE t.fk_naudotojas = ?
       ORDER BY s.daviklioID DESC LIMIT 6`,
      [userId],
    );

    // 6. Teritorijų statistika
    const territoryRows = await this.dataSource.query(
      `SELECT t.teritorijosID AS id, t.pavadinimas AS name, COUNT(s.daviklioID) AS sensorCount,
              SUM(CASE WHEN st.name = 'neveikia' THEN 1 ELSE 0 END) AS offCount,
              SUM(CASE WHEN st.name = 'suzadintas' THEN 1 ELSE 0 END) AS warningCount
       FROM teritorija t
       LEFT JOIN sensorius s ON s.fk_teritorija = t.teritorijosID
       LEFT JOIN statusas st ON st.id_statusas = s.fk_statusas
       WHERE t.fk_naudotojas = ?
       GROUP BY t.teritorijosID, t.pavadinimas
       ORDER BY t.teritorijosID ASC LIMIT 6`,
      [userId],
    );

    // Formatuojame teritorijų būsenas
    const territories = territoryRows.map((row: any) => {
      let status: 'secure' | 'warning' | 'alert' = 'secure';
      let description = `Sensorių skaičius: ${Number(row.sensorCount) || 0}`;

      if (Number(row.offCount) > 0) {
        status = 'alert';
        description = 'Yra neveikiančių sensorių';
      } else if (Number(row.warningCount) > 0) {
        status = 'warning';
        description = 'Yra sužadintų sensorių';
      }

      return {
        id: row.id,
        name: row.name,
        status,
        description,
      };
    });

    return {
      stats: {
        activeEvents: Number(activeEventsRows[0]?.count || 0),
        activeSensors: Number(activeSensorsRows[0]?.count || 0),
        territories: Number(territoryCountRows[0]?.count || 0),
      },
      latestEvents: latestEvents.map((row: any) => ({
        id: row.id,
        type: row.type,
        territory: row.territory,
        time: row.time ? new Date(row.time).toLocaleString('lt-LT') : '-',
      })),
      sensors: sensors.map((row: any) => ({
        id: row.id,
        name: row.name,
        location: row.location,
        status: row.status,
        top: row.top,
        left: row.left,
        battery: row.battery,
      })),
      territories,
    };
  }
}