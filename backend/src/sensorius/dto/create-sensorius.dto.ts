export class CreateSensoriusDto {
  tuyaDeviceId!: string;
  pavadinimas!: string;
  tipas!: string;
  fk_teritorija!: number;
  fk_statusas!: number;
  koordinates?: string;
  top?: string;
  left?: string;
}