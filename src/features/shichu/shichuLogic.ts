import { TEN_KAN, JUNI_SHI, TenKan, JuniShi } from './shichu.data';

const BASELINE = new Date(1900, 0, 31); // 1900-01-31 = 甲子
const MS_PER_DAY = 86400000;

export type DayPillar = { kan: TenKan; shi: JuniShi; index: number };

export function calcDayPillar(birthdate: Date): DayPillar {
  const noon = new Date(birthdate.getFullYear(), birthdate.getMonth(), birthdate.getDate(), 12);
  const days = Math.floor((noon.getTime() - BASELINE.getTime()) / MS_PER_DAY);
  const index = ((days % 60) + 60) % 60;
  return {
    kan: TEN_KAN[index % 10],
    shi: JUNI_SHI[index % 12],
    index,
  };
}

export type ValidationResult = 'ok' | 'future' | 'too_old' | 'invalid';

export function validateBirthdate(date: Date): ValidationResult {
  if (isNaN(date.getTime())) return 'invalid';
  const now = new Date();
  if (date.getTime() > now.getTime()) return 'future';
  if (date.getTime() < BASELINE.getTime()) return 'too_old';
  return 'ok';
}
