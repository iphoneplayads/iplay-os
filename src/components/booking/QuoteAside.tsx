import type { BookingStepId } from '@/types/booking';
import type { DeviceModel, Price, Service, ServiceOption } from '@/types/domain';
import { formatBRL } from '@/lib/utils/format';
import { displayInstallment, effectiveCard, effectivePix, priceInstallmentCount } from '@/lib/pricing';

export interface QuoteSelection {
  model: DeviceModel | null;
  service: Service | null;
  option: ServiceOption | null;
  price: Price | null;
  warrantyLabel: string | null;
}

/** Resumo fixo do orçamento (desktop: lateral fixa; mobile: antes do CTA). */
export function QuoteAside({
  selection,
  onEdit,
  compact,
  addonName,
  addonPrice = 0,
}: {
  selection: QuoteSelection;
  onEdit: (step: BookingStepId) => void;
  compact?: boolean;
  addonName?: string | null;
  addonPrice?: number;
}) {
  return (
    <div className={compact ? 'rounded-2xl border border-linha bg-musgo p-4 text-sm' : 'sticky top-24 rounded-2xl border border-linha bg-musgo p-4 text-sm'}>
      <p className="font-display font-extrabold text-gelo">Seu orçamento</p>
      <dl className="mt-2 space-y-1.5 text-nevoa">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-cinza">iPhone</dt>
          <dd className="text-right">
            <span className="font-semibold text-gelo">{selection.model?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('model')} />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-cinza">Serviço</dt>
          <dd className="text-right">
            <span className="font-semibold text-gelo">{selection.service?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('service')} />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-cinza">Opção</dt>
          <dd className="text-right">
            <span className="font-semibold text-gelo">{selection.option?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('option')} />
          </dd>
        </div>
        {addonName && addonPrice > 0 && (
          <div className="flex items-center justify-between gap-2 border-t border-linha pt-2">
            <dt className="text-cinza">Película</dt>
            <dd className="text-right font-semibold text-gelo">{addonName} <span className="text-lima">{formatBRL(addonPrice)}</span></dd>
          </div>
        )}
        <div className={`flex items-center justify-between gap-2 ${addonName && addonPrice > 0 ? '' : 'border-t border-linha pt-2'}`}>
          <dt className="text-cinza">Cartão</dt>
          <dd className="text-right font-display text-base font-extrabold text-gelo">
            {selection.price
              ? `${priceInstallmentCount(selection.price)}x de ${formatBRL(displayInstallment(effectiveCard(selection.price) + addonPrice, priceInstallmentCount(selection.price)))} (total ${formatBRL(effectiveCard(selection.price) + addonPrice)})`
              : '—'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="pt-0.5 text-cinza">Pix</dt>
          <dd className="max-w-[175px] text-right text-sm font-bold text-lima">
            {selection.price ? <>{formatBRL(effectivePix(selection.price) + addonPrice)}<span className="block text-[11px] font-semibold text-cinza">com desconto no Pix</span></> : '—'}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-cinza">Garantia</dt>
          <dd className="text-right font-semibold text-gelo">{selection.warrantyLabel ?? '—'}</dd>
        </div>
      </dl>
    </div>
  );
}

function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-xs font-bold text-lima underline underline-offset-2">
      Alterar
    </button>
  );
}
