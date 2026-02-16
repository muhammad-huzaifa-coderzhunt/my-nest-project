import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1770927811368 implements MigrationInterface {
    name = 'InitialSchema1770927811368'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "sponsors" ("id" SERIAL NOT NULL, "sponsor_name" character varying NOT NULL, "industry_name" character varying NOT NULL, "website_name" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6d1114fe7e65855154351b66bfc" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "events" ("id" SERIAL NOT NULL, "event_name" character varying NOT NULL, "description" text NOT NULL, "date" TIMESTAMP NOT NULL, "total_capacity" integer NOT NULL, "available_tickets" integer NOT NULL, CONSTRAINT "PK_40731c7151fe4be3116e45ddf73" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "full_name" character varying NOT NULL, "email" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."ticket_status_enum" AS ENUM('available', 'reserved', 'sold')`);
        await queryRunner.query(`CREATE TABLE "ticket" ("id" SERIAL NOT NULL, "serial_number" character varying NOT NULL, "price" integer NOT NULL, "status" "public"."ticket_status_enum" NOT NULL, "reserved_until" TIMESTAMP NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "event_id" integer, "user_id" integer, CONSTRAINT "PK_d9a0835407701eb86f874474b7c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "event_sponsors" ("eventsId" integer NOT NULL, "sponsorsId" integer NOT NULL, CONSTRAINT "PK_49c23061b07d49a46c7c5ff2d2a" PRIMARY KEY ("eventsId", "sponsorsId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_468f8ff847239d02a53c270dbd" ON "event_sponsors" ("eventsId") `);
        await queryRunner.query(`CREATE INDEX "IDX_cc8d2606ed86b95b00b707348f" ON "event_sponsors" ("sponsorsId") `);
        await queryRunner.query(`ALTER TABLE "ticket" ADD CONSTRAINT "FK_902a22d2110174b48925314c875" FOREIGN KEY ("event_id") REFERENCES "events"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ticket" ADD CONSTRAINT "FK_368610dc3312f9b91e9ace40354" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "event_sponsors" ADD CONSTRAINT "FK_468f8ff847239d02a53c270dbd5" FOREIGN KEY ("eventsId") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "event_sponsors" ADD CONSTRAINT "FK_cc8d2606ed86b95b00b707348fe" FOREIGN KEY ("sponsorsId") REFERENCES "sponsors"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "event_sponsors" DROP CONSTRAINT "FK_cc8d2606ed86b95b00b707348fe"`);
        await queryRunner.query(`ALTER TABLE "event_sponsors" DROP CONSTRAINT "FK_468f8ff847239d02a53c270dbd5"`);
        await queryRunner.query(`ALTER TABLE "ticket" DROP CONSTRAINT "FK_368610dc3312f9b91e9ace40354"`);
        await queryRunner.query(`ALTER TABLE "ticket" DROP CONSTRAINT "FK_902a22d2110174b48925314c875"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_cc8d2606ed86b95b00b707348f"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_468f8ff847239d02a53c270dbd"`);
        await queryRunner.query(`DROP TABLE "event_sponsors"`);
        await queryRunner.query(`DROP TABLE "ticket"`);
        await queryRunner.query(`DROP TYPE "public"."ticket_status_enum"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "events"`);
        await queryRunner.query(`DROP TABLE "sponsors"`);
    }

}
