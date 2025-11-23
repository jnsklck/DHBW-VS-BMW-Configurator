CREATE TABLE "engine"
(
    "engine_id"               varchar(30) PRIMARY KEY NOT NULL,
    "model_id"                varchar(30),
    "engine_name"             varchar(30),
    "power_kw"                smallint,
    "top_speed_kph"           smallint,
    "time_to_100kph"          numeric(4, 2),
    "is_electric"             boolean,
    "is_hybrid"               boolean,
    "fuel_type"               varchar(12),
    "co2_emissions_g_km"      smallint,
    "wltp_consumption_liters" numeric(3, 1),
    "wltp_consumption_kwh"    numeric(3, 1),
    "electric_range_km"       smallint,
    "drivetrain"              varchar(3),
    "price"                   integer
);
--> statement-breakpoint
CREATE TABLE "model"
(
    "model_id"     varchar(10) PRIMARY KEY NOT NULL,
    "model_name"   varchar(30),
    "vehicle_type" varchar(10),
    "model_series" char(1)
);
--> statement-breakpoint
ALTER TABLE "engine"
    ADD CONSTRAINT "engine_model_id_model_model_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."model" ("model_id") ON DELETE no action ON UPDATE no action;