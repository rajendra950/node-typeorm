import { MigrationInterface, QueryRunner, Table, TableIndex } from 'typeorm';

export class CreateUserMaster1699900000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'user_master',
        columns: [
          {
            name: 'user_id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'first_name',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'last_name',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'password',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'mobile_no',
            type: 'varchar',
            length: '20',
            isNullable: false,
          },
          {
            name: 'email_id',
            type: 'varchar',
            length: '255',
            isNullable: false,
            isUnique: true,
          },
          {
            name: 'creation_date',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'modification_date',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'is_active',
            type: 'boolean',
            default: true,
          },
          {
            name: 'is_email_verified',
            type: 'boolean',
            default: false,
          },
          {
            name: 'last_login',
            type: 'timestamp',
            isNullable: true,
          },
        ],
      }),
      true
    );

    // Create indexes
    await queryRunner.createIndex(
      'user_master',
      new TableIndex({
        name: 'IDX_user_master_email_id',
        columnNames: ['email_id'],
      })
    );

    await queryRunner.createIndex(
      'user_master',
      new TableIndex({
        name: 'IDX_user_master_mobile_no',
        columnNames: ['mobile_no'],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('user_master', 'IDX_user_master_mobile_no');
    await queryRunner.dropIndex('user_master', 'IDX_user_master_email_id');
    await queryRunner.dropTable('user_master');
  }
}

