import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const orders = sqliteTable('orders', {id:text('id').primaryKey(),created:text('created').notNull(),status:text('status').notNull(),answers:text('answers').notNull()});
