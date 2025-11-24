import {
    boolean,
    char,
    foreignKey,
    integer,
    numeric,
    pgTable,
    primaryKey,
    smallint,
    text,
    varchar
} from 'drizzle-orm/pg-core';
import {relations} from 'drizzle-orm';

// Model table
export const model = pgTable('model', {
    modelId: varchar('model_id', {length: 10}).primaryKey(),
    modelName: varchar('model_name', {length: 30}).notNull(),
    vehicleType: varchar('vehicle_type', {length: 10}).notNull(),
    modelSeries: char('model_series', {length: 1}).notNull(),
    slogan: text('slogan').notNull(),
    subslogan: text('subslogan').notNull().default(''),
    bannerImage: text('banner_image_filename').notNull().default(''),
});

// Engine table
export const engine = pgTable('engine', {
    engineId: varchar('engine_id', {length: 30}).primaryKey(),
    modelId: varchar('model_id', {length: 10}).references(() => model.modelId).notNull(),
    engineName: varchar('engine_name', {length: 30}),
    powerKw: smallint('power_kw'),
    topSpeedKph: smallint('top_speed_kph'),
    timeTo100kph: numeric('time_to_100kph', {precision: 4, scale: 2}),
    isElectric: boolean('is_electric'),
    isHybrid: boolean('is_hybrid'),
    fuelType: varchar('fuel_type', {length: 12}),
    co2EmissionsGKm: smallint('co2_emissions_g_km'),
    wltpConsumptionLiters: numeric('wltp_consumption_liters', {precision: 3, scale: 1}),
    wltpConsumptionKwh: numeric('wltp_consumption_kwh', {precision: 3, scale: 1}),
    electricRangeKm: smallint('electric_range_km'),
    drivetrain: varchar('drivetrain', {length: 3}),
    price: integer('price'),
    isStandard: boolean('is_standard').notNull().default(false),
});

// Color Tabelle
export const color = pgTable('color', {
    colorId: varchar('color_id', {length: 50}).primaryKey(),
    colorName: varchar('color_name', {length: 50}).notNull(),
    price: smallint('price').notNull(),
    colorType: varchar('color_type', {length: 8}).notNull(),
    // Note: actual DB column is singular: color_image_filepath
    color_image_filepath: text('color_image_filepath').notNull().default('')
});

// Model_Color Verknüpfungstabelle
export const modelColor = pgTable('model_color', {
    modelId: varchar('model_id', {length: 10}).notNull(),
    colorId: varchar('color_id', {length: 30}).notNull(),
    is_standard: boolean('is_standard').notNull().default(false)
}, (table) => ({
    pk: primaryKey({columns: [table.modelId, table.colorId]}),
    colorFk: foreignKey({
        columns: [table.colorId],
        foreignColumns: [color.colorId]
    })
}));

// Relations
export const modelRelations = relations(model, ({many}) => ({
    engines: many(engine),
}));

export const engineRelations = relations(engine, ({one}) => ({
    model: one(model, {
        fields: [engine.modelId],
        references: [model.modelId],
    }),
}));