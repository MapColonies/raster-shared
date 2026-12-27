import { z } from 'zod';

export const ingestionDateUTCSchema = z
  // z.coerce.date() alone would turn null into 1970-01-01, so only strings and dates are let through to it
  .custom<Date>((value) => typeof value === 'string' || value instanceof Date, { message: 'Ingestion date UTC should be a datetime' })
  .pipe(
    z.coerce.date().refine((ingestionDateUTC) => ingestionDateUTC <= new Date(), {
      message: 'Ingestion date UTC should be less than or equal to current timestamp',
    })
  )
  .describe('ingestionDateUTCSchema');
