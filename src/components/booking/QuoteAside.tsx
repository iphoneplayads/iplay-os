import type { BookingStepId } from '@/types/booking';
import type { DeviceModel, Price, Service, ServiceOption } from '@/types/domain';
import { formatBRL } from '@/lib/utils/format';
import { effectiveCard, effectivePix, installmentValueForTotal, priceInstallmentCount } from '@/lib/pricing';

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
    <div className={compact ? 'rounded-2xl border border-linha bg-musgo p-5 text-sm' : 'sticky top-24 rounded-2xl border border-linha bg-musgo p-6 text-sm'}>
      <p className="font-display font-extrabold text-gelo">Seu orçamento</p>
      <dl className="mt-4 space-y-3.5 text-nevoa">
        <div className="flex items-start justify-between gap-4">
          <dt className="text-cinza">iPhone</dt>
          <dd className="min-w-0 text-right leading-snug">
            <span className="font-semibold text-gelo">{selection.model?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('model')} />
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="text-cinza">Serviço</dt>
          <dd className="min-w-0 text-right leading-snug">
            <span className="font-semibold text-gelo">{selection.service?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('service')} />
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="text-cinza">Opção</dt>
          <dd className="min-w-0 text-right leading-snug">
            <span className="font-semibold text-gelo">{selection.option?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('option')} />
          </dd>
        </div>
        {addonName && addonPrice > 0 && (
          <div className="flex items-start justify-between gap-4 border-t border-linha pt-3.5">
            <dt className="text-cinza">Película</dt>
            <dd className="min-w-0 text-right font-semibold leading-snug text-gelo"><span className="block">{addonName}</span><span className="text-lima">{formatBRL(addonPrice)}</span></dd>
          </div>
        )}
        <div className={`flex items-start justify-between gap-4 ${addonName && addonPrice > 0 ? '' : 'border-t border-linha pt-3.5'}`}>
          <dt className="text-cinza">Cartão</dt>
          <dd className="min-w-0 text-right font-display text-base font-extrabold leading-snug text-gelo">
            {selection.price ? <><span className="block whitespace-nowrap">{priceInstallmentCount(selection.price)}x de {formatBRL(installmentValueForTotal(selection.price, addonPrice))}</span><span className="block text-xs font-semibold text-cinza">total {formatBRL(effectiveCard(selection.price) + addonPrice)}</span></> : '—'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="pt-0.5 text-cinza">Pix</dt>
          <dd className="text-right text-base font-extrabold whitespace-nowrap text-lima">
            {selection.price ? <>{formatBRL(effectivePix(selection.price) + addonPrice)}<span className="block text-[11px] font-semibold text-cinza">com desconto no Pix</span></> : '—'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="text-cinza">Garantia</dt>
          <dd className="text-right font-semibold text-gelo">{selection.warrantyLabel ?? '—'}</dd>
        </div>
      </dl>
    </div>
  );
}

function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="ml-2 whitespace-nowrap text-xs font-bold text-lima underline underline-offset-2">
      Alterar
    </button>
  );
}
