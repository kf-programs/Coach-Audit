export type DayPeriod = 'Morning' | 'Midday' | 'Afternoon' | 'Evening' | 'Night';

export interface PeriodData {
    attention: string;
    energy: string;
    capacity: string;
}

export interface DayData {
    dayId: string;
    Morning: PeriodData;
    Midday: PeriodData;
    Afternoon: PeriodData;
    Evening: PeriodData;
    Night: PeriodData;
    comment?: string; // Optional comment field for day feedback
}

export interface MiniAuditData {
    day1: DayData;
    day2: DayData;
}
