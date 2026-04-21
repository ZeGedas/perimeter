import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(private readonly dataSource: DataSource) {}

  async getSummary() {
    const [activeEventsRows] = await Promise.all([
      this.dataSource.query(`
        SELECT COUNT(*) AS count
        FROM ivykis
        WHERE pabaigos_laikas IS NULL
      `),
    ]);

    const [activeSensorsRows] = await Promise.all([
      this.dataSource.query(`
        SELECT COUNT(*) AS count
        FROM sensorius s
        INNER JOIN statusas st ON st.id_statusas = s.fk_statusas
        WHERE st.name = 'aktyvus'
      `),
    ]);

    const [territoryCountRows] = await Promise.all([
      this.dataSource.query(`
        SELECT COUNT(*) AS count
        FROM teritorija
      `),
    ]);

    const latestEvents = await this.dataSource.query(`
      SELECT 
        i.ivykioID AS id,
        COALESCE(s.tipas, 'Sensoriaus suveikimas') AS type,
        COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS territory,
        i.pradzios_laikas AS time
      FROM ivykis i
      INNER JOIN sensorius s ON s.daviklioID = i.fk_sensorius
      LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
      ORDER BY i.pradzios_laikas DESC
      LIMIT 5
    `);

    const sensors = await this.dataSource.query(`
  SELECT
    s.daviklioID AS id,
    COALESCE(s.pavadinimas, s.tipas, CONCAT('Sensorius #', s.daviklioID)) AS name,
    COALESCE(t.pavadinimas, 'Nežinoma teritorija') AS location,
    COALESCE(st.name, 'neveikia') AS status,
    s.top,
    s.left
  FROM sensorius s
  LEFT JOIN statusas st ON st.id_statusas = s.fk_statusas
  LEFT JOIN teritorija t ON t.teritorijosID = s.fk_teritorija
  ORDER BY s.daviklioID DESC
  LIMIT 6
`);

    const territoryRows = await this.dataSource.query(`
      SELECT
        t.teritorijosID AS id,
        COALESCE(t.pavadinimas, CONCAT('Teritorija #', t.teritorijosID)) AS name,
        COUNT(s.daviklioID) AS sensorCount,
        SUM(CASE WHEN st.name = 'neveikia' THEN 1 ELSE 0 END) AS offCount,
        SUM(CASE WHEN st.name = 'suzadintas' THEN 1 ELSE 0 END) AS warningCount
      FROM teritorija t
      LEFT JOIN sensorius s ON s.fk_teritorija = t.teritorijosID
      LEFT JOIN statusas st ON st.id_statusas = s.fk_statusas
      GROUP BY t.teritorijosID, t.pavadinimas
      ORDER BY t.teritorijosID ASC
      LIMIT 6
    `);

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
      })),
      territories,
    };
  }
}
