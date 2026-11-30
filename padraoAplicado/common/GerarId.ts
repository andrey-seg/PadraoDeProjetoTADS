import { randomUUID } from "node:crypto";

export function GerarId(instance: string): string{

    const uuid = randomUUID();
    const className = instance.trim().toLocaleLowerCase();
    return `${className} - ${uuid}`;
}