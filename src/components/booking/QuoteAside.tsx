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
        <div className="flex items-start justify-between gap-4 lg:gap-3">
          <dt className="text-cinza lg:flex-none lg:whitespace-nowrap">iPhone</dt>
          <dd className="min-w-0 text-right leading-snug lg:whitespace-nowrap">
            <span className="font-semibold text-gelo">{selection.model?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('model')} />
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 lg:gap-3">
          <dt className="text-cinza lg:flex-none lg:whitespace-nowrap">Serviço</dt>
          <dd className="min-w-0 text-right leading-snug lg:whitespace-nowrap">
            <span className="font-semibold text-gelo">{selection.service?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('service')} />
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 lg:gap-3">
          <dt className="text-cinza lg:flex-none lg:whitespace-nowrap">Opção</dt>
          <dd className="min-w-0 text-right leading-snug lg:whitespace-nowrap">
            <span className="font-semibold text-gelo">{selection.option?.name ?? '—'}</span>{' '}
            <EditButton onClick={() => onEdit('option')} />
          </dd>
        </div>
        {addonName && addonPrice > 0 && (
          <div className="flex items-start justify-between gap-4 border-t border-linha pt-3.5 lg:gap-3">
            <dt className="text-cinza lg:flex-none lg:whitespace-nowrap">Película</dt>
            <dd className="min-w-0 text-right font-semibold leading-snug text-gelo lg:whitespace-nowrap"><span className="block lg:whitespace-nowrap">{addonName}</span><span className="text-lima">{formatBRL(addonPrice)}</span></dd>
          </div>
        )}
        <div className={`flex items-start justify-between gap-4 lg:gap-3 ${addonName && addonPrice > 0 ? '' : 'border-t border-linha pt-3.5'}`}>
          <dt className="text-cinza lg:flex-none lg:whitespace-nowrap">Cartão</dt>
          <dd className="min-w-0 text-right font-display text-base font-extrabold leading-snug text-gelo lg:whitespace-nowrap">
            {selection.price ? <><span className="block whitespace-nowrap">{priceInstallmentCount(selection.price)}x de {formatBRL(installmentValueForTotal(selection.price, addonPrice))}</span><span className="block text-xs font-semibold text-cinza lg:whitespace-nowrap">total {formatBRL(effectiveCard(selection.price) + addonPrice)}</span></> : '—'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="pt-0.5 text-cinza lg:flex-none lg:whitespace-nowrap">Pix</dt>
          <dd className="text-right text-base font-extrabold whitespace-nowrap text-lima">
            {selection.price ? <>{formatBRL(effectivePix(selection.price) + addonPrice)}<span className="block text-[11px] font-semibold text-cinza lg:whitespace-nowrap">com desconto no Pix</span></> : '—'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 lg:gap-3">
          <dt className="text-cinza lg:flex-none lg:whitespace-nowrap">Garantia</dt>
          <dd className="text-right font-semibold text-gelo lg:whitespace-nowrap">{selection.warrantyLabel ?? '—'}</dd>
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
