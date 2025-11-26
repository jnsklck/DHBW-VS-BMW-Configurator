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
    modelFk: foreignKey({
        columns: [table.modelId],
        foreignColumns: [model.modelId]
    }),
    colorFk: foreignKey({
        columns: [table.colorId],
        foreignColumns: [color.colorId]
    })
}));

export const wheelRims = pgTable('wheel_rim', {
    wheelRimId: varchar('rim_id', {length: 30}).primaryKey(),
    wheelRimName: varchar('rim_name', {length: 30}).notNull(),
    price: smallint('rim_price').notNull().default(0),
    rimDiameter: smallint('rim_diameter').notNull(),
});

export const model_rim = pgTable('model_rim', {
    modelId: varchar('model_id', {length: 10}).notNull(),
    wheelRimId: varchar('rim_id', {length: 30}).notNull(),
    is_standard: boolean('is_standard').notNull().default(false)
}, (table) => ({
    pk: primaryKey({columns: [table.modelId, table.wheelRimId]}),
    modelFk: foreignKey({
        columns: [table.modelId],
        foreignColumns: [model.modelId]
    }),
    rimFk: foreignKey({
        columns: [table.wheelRimId],
        foreignColumns: [wheelRims.wheelRimId]
    })
}));

export const interieur = pgTable('interieur', {
    interieurId: varchar('interieur_id', {length: 50}).primaryKey(),
    modelId: varchar('model_id', {length: 10}).references(() => model.modelId).notNull(),
    interieurName: varchar('interieur_name', {length: 50}).notNull(),
    price: smallint('price').notNull().default(0),
    isStandard: boolean('is_standard').notNull().default(false),
    interieurType: varchar('interieur_type', {length: 20}).notNull(),
});


export const equipment_options = pgTable('equipment_options', {
    optionId: varchar('option_id', {length: 50}).primaryKey(),
    optionName: varchar('option_name', {length: 50}).notNull(),
    optionDescription: varchar('option_description').notNull(),
    price: smallint('price').notNull().default(0),
    isDriverAssistance: boolean('is_driver_assistance').notNull().default(false),
});

export const equipment_packages = pgTable('equipment_packages', {
    packageId: varchar('package_id', {length: 30}).primaryKey(),
    packageName: varchar('package_name', {length: 30}).notNull(),
    packageDescription: varchar('package_description').notNull(),
});

export const package_contents = pgTable('package_contents', {
    packageId: varchar('package_id', {length: 30}).references(() => equipment_packages.packageId).notNull(),
    optionId: varchar('option_id', {length: 50}).references(() => equipment_options.optionId).notNull(),
});

export const accessory = pgTable('accessory', {
    accessoryId: varchar('accessory_id', {length: 50}).primaryKey(),
    accessoryName: varchar('accessory_name', {length: 50}).notNull(),
    accessoryDescription: varchar('accessory_description').notNull(),
    price: smallint('accessory_price').notNull().default(0),
});

export const service = pgTable('service', {
    serviceId: varchar('service_id', {length: 30}).primaryKey(),
    serviceName: varchar('service_name', {length: 30}).notNull(),
    serviceDescription: varchar('service_description'),
    price: smallint('service_price'),
});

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