import type { CSSProperties } from 'react';
import type { DeviceModel } from '@/types/domain';
import { cn } from '@/lib/utils/format';

export function ModelSelector({
  models,
  selectedId,
  onSelect,
}: {
  models: DeviceModel[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  // Agrupa por geração (family), na ordem em que aparecem: no desktop cada
  // geração ocupa uma linha inteira (todos os 17, depois os 16, e assim por
  // diante), aproveitando a largura. No mobile a grade segue como antes.
  const groups: { family: string; items: DeviceModel[] }[] = [];
  for (const m of models) {
    const family = m.family ?? 'Outros';
    const group = groups.find((g) => g.family === family);
    if (group) group.items.push(m);
    else groups.push({ family, items: [m] });
  }

  return (
    <div className="space-y-2">
      {groups.map((group) => (
        <div
          key={group.family}
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
          style={{ '--cols': group.items.length } as CSSProperties}
        >
          {group.items.map((m) => {
            const active = m.id === selectedId;
            return (
              <button
                key={m.id}
                onClick={() => onSelect(m.id)}
                aria-pressed={active}
                className={cn(
                  // lg (1024–1279): coluna de modelos mais estreita (orçamento
                  // mais largo) — padding/fonte menores para o nome do modelo
                  // não quebrar. xl volta ao tamanho de antes. Mobile igual.
                  'rounded-2xl border p-4 text-left transition active:scale-[0.99] lg:p-3 xl:p-4',
                  active
                    ? 'border-lima bg-lima text-noite'
                    : 'border-linha bg-musgo text-gelo hover:border-cinza',
                )}
              >
                <span className="block font-bold lg:text-[13px] xl:text-base">{m.name}</span>
                <span className={cn('text-xs', active ? 'text-noite/70' : 'text-cinza')}>
                  {m.year ?? ''}
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
