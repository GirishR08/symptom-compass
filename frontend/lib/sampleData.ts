export interface DayEntry {
  date: string;
  symptom_severity: number;
  sleep_hours: number;
  stress_level: number;
  activity_minutes: number;
  weather_change: number;
  screen_time_evening: number;
  outdoor_time: number;
}

export const SAMPLE_DATA: DayEntry[] = [
  {"date":"2026-05-01","symptom_severity":4.5,"sleep_hours":6.3,"stress_level":5.3,"activity_minutes":39,"weather_change":-0.4,"screen_time_evening":2.4,"outdoor_time":0},
  {"date":"2026-05-02","symptom_severity":3.5,"sleep_hours":6.2,"stress_level":5.7,"activity_minutes":30,"weather_change":-0.8,"screen_time_evening":3.7,"outdoor_time":36},
  {"date":"2026-05-03","symptom_severity":5.1,"sleep_hours":5.3,"stress_level":6.0,"activity_minutes":51,"weather_change":-2.2,"screen_time_evening":2.5,"outdoor_time":17},
  {"date":"2026-05-04","symptom_severity":5.0,"sleep_hours":6.1,"stress_level":6.5,"activity_minutes":42,"weather_change":-4.4,"screen_time_evening":2.3,"outdoor_time":29},
  {"date":"2026-05-05","symptom_severity":6.4,"sleep_hours":5.2,"stress_level":6.6,"activity_minutes":0,"weather_change":2.3,"screen_time_evening":0,"outdoor_time":5},
  {"date":"2026-05-06","symptom_severity":2.1,"sleep_hours":7.3,"stress_level":3.1,"activity_minutes":42,"weather_change":2.6,"screen_time_evening":1.5,"outdoor_time":18},
  {"date":"2026-05-07","symptom_severity":2.7,"sleep_hours":7.5,"stress_level":6.8,"activity_minutes":32,"weather_change":0.3,"screen_time_evening":3.1,"outdoor_time":32},
  {"date":"2026-05-08","symptom_severity":5.3,"sleep_hours":5.9,"stress_level":6.5,"activity_minutes":20,"weather_change":-2.2,"screen_time_evening":4.8,"outdoor_time":0},
  {"date":"2026-05-09","symptom_severity":2.3,"sleep_hours":8.2,"stress_level":6.5,"activity_minutes":42,"weather_change":2.3,"screen_time_evening":3.9,"outdoor_time":18},
  {"date":"2026-05-10","symptom_severity":2.9,"sleep_hours":7.6,"stress_level":2.6,"activity_minutes":26,"weather_change":-1.6,"screen_time_evening":2.8,"outdoor_time":12},
  {"date":"2026-05-11","symptom_severity":5.1,"sleep_hours":9.3,"stress_level":6.7,"activity_minutes":13,"weather_change":1.7,"screen_time_evening":1.9,"outdoor_time":0},
  {"date":"2026-05-12","symptom_severity":5.4,"sleep_hours":6.4,"stress_level":7.0,"activity_minutes":11,"weather_change":-1.7,"screen_time_evening":2.2,"outdoor_time":0},
  {"date":"2026-05-13","symptom_severity":5.8,"sleep_hours":7.0,"stress_level":7.9,"activity_minutes":25,"weather_change":-1.7,"screen_time_evening":2.8,"outdoor_time":24},
  {"date":"2026-05-14","symptom_severity":1.5,"sleep_hours":6.8,"stress_level":3.5,"activity_minutes":43,"weather_change":2.7,"screen_time_evening":2.9,"outdoor_time":51},
  {"date":"2026-05-15","symptom_severity":7.9,"sleep_hours":6.1,"stress_level":8.7,"activity_minutes":27,"weather_change":5.9,"screen_time_evening":2.0,"outdoor_time":0},
  {"date":"2026-05-16","symptom_severity":4.8,"sleep_hours":7.5,"stress_level":6.9,"activity_minutes":0,"weather_change":4.3,"screen_time_evening":3.2,"outdoor_time":34},
  {"date":"2026-05-17","symptom_severity":4.9,"sleep_hours":6.5,"stress_level":8.9,"activity_minutes":4,"weather_change":-1.9,"screen_time_evening":2.1,"outdoor_time":54},
  {"date":"2026-05-18","symptom_severity":1.7,"sleep_hours":6.6,"stress_level":3.0,"activity_minutes":29,"weather_change":-1.1,"screen_time_evening":1.3,"outdoor_time":42},
  {"date":"2026-05-19","symptom_severity":8.7,"sleep_hours":6.8,"stress_level":8.2,"activity_minutes":0,"weather_change":6.9,"screen_time_evening":2.4,"outdoor_time":28},
  {"date":"2026-05-20","symptom_severity":3.7,"sleep_hours":7.7,"stress_level":6.7,"activity_minutes":56,"weather_change":-5.0,"screen_time_evening":3.2,"outdoor_time":21},
  {"date":"2026-05-21","symptom_severity":1.7,"sleep_hours":6.7,"stress_level":5.1,"activity_minutes":65,"weather_change":-3.7,"screen_time_evening":1.9,"outdoor_time":28},
  {"date":"2026-05-22","symptom_severity":5.0,"sleep_hours":6.8,"stress_level":7.1,"activity_minutes":54,"weather_change":-1.2,"screen_time_evening":2.5,"outdoor_time":0},
  {"date":"2026-05-23","symptom_severity":2.8,"sleep_hours":7.1,"stress_level":4.1,"activity_minutes":48,"weather_change":1.6,"screen_time_evening":2.6,"outdoor_time":37},
  {"date":"2026-05-24","symptom_severity":7.1,"sleep_hours":6.8,"stress_level":9.8,"activity_minutes":30,"weather_change":1.8,"screen_time_evening":2.2,"outdoor_time":23},
  {"date":"2026-05-25","symptom_severity":4.8,"sleep_hours":7.1,"stress_level":7.9,"activity_minutes":15,"weather_change":0.4,"screen_time_evening":0.8,"outdoor_time":27},
  {"date":"2026-05-26","symptom_severity":3.8,"sleep_hours":7.5,"stress_level":6.7,"activity_minutes":5,"weather_change":-1.8,"screen_time_evening":3.0,"outdoor_time":15},
  {"date":"2026-05-27","symptom_severity":4.0,"sleep_hours":6.4,"stress_level":4.0,"activity_minutes":35,"weather_change":1.4,"screen_time_evening":3.0,"outdoor_time":6},
  {"date":"2026-05-28","symptom_severity":6.9,"sleep_hours":5.6,"stress_level":6.3,"activity_minutes":25,"weather_change":3.0,"screen_time_evening":4.8,"outdoor_time":0},
  {"date":"2026-05-29","symptom_severity":6.7,"sleep_hours":6.4,"stress_level":9.3,"activity_minutes":25,"weather_change":-0.9,"screen_time_evening":4.7,"outdoor_time":9},
  {"date":"2026-05-30","symptom_severity":7.3,"sleep_hours":5.7,"stress_level":5.6,"activity_minutes":19,"weather_change":-1.5,"screen_time_evening":2.7,"outdoor_time":0},
];
