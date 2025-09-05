import { config } from 'dotenv';
config();

import '@/ai/flows/identify-document-type.ts';
import '@/ai/flows/ask-follow-up-questions.ts';