import { PrimaryColumn, Column, BeforeInsert } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

export abstract class UWEBaseEntity {
  @PrimaryColumn({ name: 'uwe_puid' })
  uwe_puid!: string;

  @Column({ name: 'uwe_timestamp', type: 'timestamp' })
  uwe_timestamp!: Date;

  @BeforeInsert()
  generateDefaults() {
    this.uwe_puid = uuidv4();
    this.uwe_timestamp = new Date();
  }

  set(key: keyof this, value: any): this {
    (this as any)[key] = value;
    return this;
  }

  get(key: keyof this): any {
    return (this as any)[key];
  }

	ifEmpty(key: keyof this, defaultValue: any): this {
		if (!this[key]) {
			(this as any)[key] = defaultValue;
		}
		return this;
	}

}