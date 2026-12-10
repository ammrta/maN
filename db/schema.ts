import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const orders = sqliteTable('orders', {id:text('id').primaryKey(),created:text('created').notNull(),status:text('status').notNull(),answers:text('answers').notNull(),clientId:text('client_id')});
export const settings = sqliteTable('settings', {key:text('key').primaryKey(),value:text('value').notNull()});

export const messages = sqliteTable('messages', {id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),authorId:text('author_id').notNull(),role:text('role').notNull(),body:text('body').notNull(),created:text('created').notNull()});
export const profiles = sqliteTable('profiles', {userId:text('user_id').primaryKey(),data:text('data').notNull()});
export const documents = sqliteTable('documents', {id:text('id').primaryKey(),userId:text('user_id').notNull(),name:text('name').notNull(),size:integer('size').notNull(),storageKey:text('storage_key').notNull(),created:text('created').notNull()});
export const orderDocuments = sqliteTable('order_documents', {id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),documentId:text('document_id').notNull().references(()=>documents.id)});
export const orderTerms = sqliteTable('order_terms', {orderId:text('order_id').primaryKey().references(()=>orders.id),data:text('data').notNull()});
export const orderEvents = sqliteTable('order_events', {id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),kind:text('kind').notNull(),body:text('body').notNull(),created:text('created').notNull()});
export const receipts = sqliteTable('receipts', {id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),stage:integer('stage').notNull(),amount:integer('amount').notNull(),reference:text('reference').notNull().unique(),created:text('created').notNull(),verifiedBy:text('verified_by').notNull()});
export const deliveries = sqliteTable('deliveries', {id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),kind:text('kind').notNull(),name:text('name').notNull(),storageKey:text('storage_key').notNull(),size:integer('size').notNull(),created:text('created').notNull()});
