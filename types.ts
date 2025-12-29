
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CHATS = 'CHATS',
  CLINIC_DEMO = 'CLINIC_DEMO',
  ROI_CALC = 'ROI_CALC',
  PROFILE = 'PROFILE'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  metadata?: any;
}

export interface Appointment {
  patientName: string;
  date: string;
  time: string;
  clinicType: string;
}
