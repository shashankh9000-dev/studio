import { config } from 'dotenv';
config();

import '@/ai/flows/realtime-announcement-generation.ts';
import '@/ai/flows/suggest-event-descriptions.ts';
import '@/ai/flows/optimize-event-schedule.ts';