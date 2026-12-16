// Reparto entre las dos profesionales del estudio (misma regla que el script de Google):
//  - Manicura y spa de manos → solo la compañera.
//  - Pedicura y spa de pies → cualquiera de las dos (primero la compañera, para dejar libre a Sonia).
//  - Todo lo demás → solo Sonia.
// Si el calendario de la compañera aún no existe, todo va a Sonia.
export type Ranges = [number, number][];
export type StaffBusy = Record<string, Record<string, Ranges>>; // profesional → día → tramos ocupados

export function staffRule(cat: string, nameEs: string): string[] {
  if (cat === "manicura") return ["comp"];
  if (cat === "pedicura") return ["comp", "sonia"];
  if (cat === "spa") return /mano/i.test(nameEs) ? ["comp"] : ["comp", "sonia"];
  return ["sonia"];
}

export function staffFor(cat: string, nameEs: string, available: string[]): string[] {
  const w = staffRule(cat, nameEs).filter((x) => available.includes(x));
  return w.length ? w : ["sonia"];
}

const clash = (r: Ranges | undefined, a: number, z: number) => (r || []).some(([s, e]) => s < z && e > a);

// ¿Cabe la reserva empezando en «start»? Los servicios van seguidos y cada uno lo hace
// una profesional libre en su tramo. Devuelve quién hace cada servicio o null si no cabe.
export function assign(
  items: { cat: string; nameEs: string; minutes: number }[],
  start: number,
  buffer: number,
  day: string,
  staff: StaffBusy,
): string[] | null {
  const available = Object.keys(staff).length ? Object.keys(staff) : ["sonia"];
  const out: string[] = [];
  let t = start;
  for (let i = 0; i < items.length; i++) {
    const end = t + items[i].minutes + (i === items.length - 1 ? buffer : 0);
    const who = staffFor(items[i].cat, items[i].nameEs, available).find((w) => !clash(staff[w]?.[day], t, end));
    if (!who) return null;
    out.push(who);
    t += items[i].minutes;
  }
  return out;
}
