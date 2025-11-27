import {boolean, char, integer, numeric, pgTable, smallint, text, varchar} from 'drizzle-orm/pg-core';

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
    isElectric: boolean('is_electric').notNull().default(false),
    isHybrid: boolean('is_hybrid').notNull().default(false),
    fuelType: varchar('fuel_type', {length: 12}),
    co2EmissionsGKm: smallint('co2_emissions_g_km'),
    wltpConsumptionLiters: numeric('wltp_consumption_liters', {precision: 3, scale: 1}),
    wltpConsumptionKwh: numeric('wltp_consumption_kwh', {precision: 3, scale: 1}),
    electricRangeKm: smallint('electric_range_km'),
    drivetrain: varchar('drivetrain', {length: 3}).notNull(),
    price: integer('price').notNull(),
    isStandard: boolean('is_standard').notNull().default(false),
});

// Color Tabelle
export const color = pgTable('color', {
    colorId: varchar('color_id', {length: 50}).primaryKey(),
    colorName: varchar('color_name', {length: 50}).notNull(),
    price: smallint('price').notNull().default(0),
    colorType: varchar('color_type', {length: 8}).notNull(),
    color_image_filepath: text('color_image_filepath').notNull().default('')
});

// Model_Color Verknüpfungstabelle
export const modelColor = pgTable('model_color', {
    modelId: varchar('model_id', {length: 10}).primaryKey().references(() => model.modelId),
    colorId: varchar('color_id', {length: 50}).primaryKey().references(() => color.colorId),
    is_standard: boolean('is_standard').notNull().default(false)
});

export const wheelRims = pgTable('wheel_rim', {
    wheelRimId: varchar('rim_id', {length: 50}).primaryKey(),
    wheelRimName: varchar('rim_name', {length: 50}).notNull(),
    price: smallint('rim_price').notNull().default(0),
    rimDiameter: smallint('rim_diameter').notNull(),
});

export const model_rim = pgTable('model_rim', {
    modelId: varchar('model_id', {length: 10}).primaryKey().references(() => model.modelId),
    wheelRimId: varchar('rim_id', {length: 50}).primaryKey().references(() => wheelRims.wheelRimId),
    is_standard: boolean('is_standard').notNull().default(false)
});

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
    optionDescription: text('option_description').notNull(),
    price: smallint('price').notNull(),
    isDriverAssistance: boolean('is_driver_assistance').notNull().default(false),
});

export const equipment_packages = pgTable('equipment_packages', {
    packageId: varchar('package_id', {length: 30}).primaryKey(),
    packageName: varchar('package_name', {length: 30}).notNull(),
    packageDescription: text('package_description').notNull(),
});

export const package_contents = pgTable('package_contents', {
    packageId: varchar('package_id', {length: 30}).primaryKey().references(() => equipment_packages.packageId),
    optionId: varchar('option_id', {length: 50}).primaryKey().references(() => equipment_options.optionId),
});

export const accessory = pgTable('accessory', {
    accessoryId: varchar('accessory_id', {length: 50}).primaryKey(),
    accessoryName: varchar('accessory_name', {length: 50}).notNull(),
    accessoryDescription: text('accessory_description').notNull(),
    price: smallint('accessory_price').notNull(),
});

export const service = pgTable('service', {
    serviceId: varchar('service_id', {length: 30}).primaryKey(),
    serviceName: varchar('service_name', {length: 30}).notNull(),
    serviceDescription: text('service_description'),
    price: smallint('service_price'),
});