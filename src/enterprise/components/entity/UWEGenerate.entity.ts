import { Column } from 'typeorm';

export const UWE_GENERATE_BY_KEYS = '__uwe_generate_by_keys__';
export const UWE_GENERATE_DT_KEYS = '__uwe_generate_dt_keys__';

export function UWEGenerateUserBy(options: { createBy: string; modifyBy: string }): ClassDecorator {
  return (target: Function) => {
    Reflect.defineMetadata(UWE_GENERATE_BY_KEYS, options, target);

    Object.defineProperty(target.prototype, options.createBy, {
      writable: true,
      enumerable: true,
      value: undefined,
    });
    Object.defineProperty(target.prototype, options.modifyBy, {
      writable: true,
      enumerable: true,
      value: undefined,
    });

    Column({ type: 'varchar', nullable: false })(target.prototype, options.createBy);
    Column({ type: 'varchar', nullable: false })(target.prototype, options.modifyBy);
  };
}

export function UWEGenerateUserDt(options: { createDt: string; modifyDt: string }): ClassDecorator {
  return (target: Function) => {
    Reflect.defineMetadata(UWE_GENERATE_DT_KEYS, options, target);

    Object.defineProperty(target.prototype, options.createDt, {
      writable: true,
      enumerable: true,
      value: undefined,
    });
    Object.defineProperty(target.prototype, options.modifyDt, {
      writable: true,
      enumerable: true,
      value: undefined,
    });

    Column({ type: 'timestamp', nullable: false })(target.prototype, options.createDt);
    Column({ type: 'timestamp', nullable: false })(target.prototype, options.modifyDt);
  };
}