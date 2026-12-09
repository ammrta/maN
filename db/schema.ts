import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const orders = sqliteTable('orders', {id:text('id').primaryKey(),created:text('created').notNull(),status:text('status').notNull(),answers:text('answers').notNull(),clientId:text('client_id')});
export const settings = sqliteTable('settings', {key:text('key').primaryKey(),value:text('value').notNull()});

export const messages = sqliteTable('messages', {id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),authorId:text('author_id').notNull(),role:text('role').notNull(),body:text('body').notNull(),created:text('created').notNull()});
