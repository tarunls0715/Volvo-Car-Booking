import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  modelId: text("model_id").notNull(),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  preferredDate: text("preferred_date").notNull(),
  dealership: text("dealership").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

// Car data type (stored in memory, not database)
export interface Car {
  id: string;
  name: string;
  tagline: string;
  type: "suv" | "sedan" | "electric";
  price: number;
  image: string;
  gallery: string[];
  interiorImages: string[];
  description: string;
  keyFeatures: string[];
  specifications: {
    performance: { label: string; value: string }[];
    safety: { label: string; value: string }[];
    technology: { label: string; value: string }[];
    dimensions: { label: string; value: string }[];
  };
}
