import { Column, getMetadataArgsStorage } from 'typeorm';

export function UWETableEntity(options: { name: string; schema: string }): ClassDecorator {
  return (target: Function) => {
    const proto = target.prototype;
    const properties = Object.keys(new (target as any)());
    const protoProps = Object.getOwnPropertyNames(proto).filter(
      p => p !== 'constructor' && p !== 'generateDefaults'
    );

    [...properties, ...protoProps].forEach(property => {
      Column({ type: 'varchar', nullable: true })(proto, property);
    });

    getMetadataArgsStorage().tables.push({
      target: target,
      name: options.name,
      schema: options.schema,
      type: 'regular',
    });
  };
}