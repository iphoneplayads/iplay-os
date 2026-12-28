import {
  BACK_GLASS_CAMPAIGN_PRICES,
  BATTERY_CAMPAIGN_PRICES,
  PRECOS_ATUALIZADOS_EM,
} from '@/data/prices/etapa4-campaign';
import { formatBRL } from '@/data/prices/screen-campaign';

/**
 * Tabelas estáticas completas (etapa 4, 2026-12-28) — mesmo formato da
 * tabela de tela: renderização pura, sem hooks/rede, entram no HTML do
 * prerender. Rótulo: Pix com desconto; no cartão, Nx de R$ X (total R$ Y).
 * Vidro traseiro: parcelas de 2x a 9x por modelo, nunca "10x".
 */

const thClass = 'px-3 py-3';
const tdClass = 'px-3 py-2.5 text-nevoa';

export function StaticBatteryPriceTable() {
  return (
    <div id="tabela-completa" className="overflow-x-auto rounded-3xl border border-linha bg-musgo">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="px-5 pb-2 pt-5 text-left font-display text-lg font-extrabold text-gelo">
          Tabela completa — troca de bateria por modelo
        </caption>
        <thead>
          <tr className="border-b border-linha text-xs uppercase tracking-wide text-cinza">
            <th scope="col" className="px-5 py-3">Modelo</th>
            <th scope="col" className={thClass}>Opção</th>
            <th scope="col" className={thClass}>Pix com desconto</th>
            <th scope="col" className={thClass}>Cartão</th>
            <th scope="col" className="px-5 py-3">Garantia</th>
          </tr>
        </thead>
        <tbody>
          {BATTERY_CAMPAIGN_PRICES.map((price) => (
            <tr key={`${price.model}-${price.option}`} className="border-b border-linha last:border-b-0">
              <th scope="row" className="px-5 py-2.5 font-semibold text-gelo">
                {price.model}
              </th>
              <td className={tdClass}>{price.option === 'Premium' ? 'Premium homologada Anatel' : 'Primeira linha'}</td>
              <td className="px-3 py-2.5 font-semibold text-lima">
                {price.pix === null ? 'Sob consulta' : formatBRL(price.pix)}
              </td>
              <td className={tdClass}>
                {price.installment === null || price.cardTotal === null
                  ? 'Sob consulta'
                  : `10x de ${formatBRL(price.installment)} (total ${formatBRL(price.cardTotal)})`}
              </td>
              <td className="px-5 py-2.5 text-nevoa">{price.warranty}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-5 pb-5 pt-3 text-xs leading-relaxed text-cinza">
        Preços atualizados em {PRECOS_ATUALIZADOS_EM}. Pix com desconto; no cartão, 10x com o valor total exibido
        antes da confirmação. Preços sujeitos a alteração sem aviso prévio.
      </p>
    </div>
  );
}

export function StaticBackGlassPriceTable() {
  return (
    <div id="tabela-completa" className="overflow-x-auto rounded-3xl border border-linha bg-musgo">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <caption className="px-5 pb-2 pt-5 text-left font-display text-lg font-extrabold text-gelo">
          Tabela completa — troca de vidro traseiro por modelo
        </caption>
        <thead>
          <tr className="border-b border-linha text-xs uppercase tracking-wide text-cinza">
            <th scope="col" className="px-5 py-3">Modelo</th>
            <th scope="col" className={thClass}>Pix com desconto</th>
            <th scope="col" className={thClass}>Cartão</th>
            <th scope="col" className={thClass}>Atendimento</th>
            <th scope="col" className="px-5 py-3">Garantia</th>
          </tr>
        </thead>
        <tbody>
          {BACK_GLASS_CAMPAIGN_PRICES.map((price) => (
            <tr key={price.model} className="border-b border-linha last:border-b-0">
              <th scope="row" className="px-5 py-2.5 font-semibold text-gelo">
                {price.model}
              </th>
              <td className="px-3 py-2.5 font-semibold text-lima">
                {price.pix === null ? 'Sob consulta' : formatBRL(price.pix)}
              </td>
              <td className={tdClass}>
                {price.installments === null || price.installment === null || price.cardTotal === null
                  ? 'Sob consulta'
                  : `${price.installments}x de ${formatBRL(price.installment)} (total ${formatBRL(price.cardTotal)})`}
              </td>
              <td className={tdClass}>{price.attendance}</td>
              <td className="px-5 py-2.5 text-nevoa">{price.warranty}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-5 pb-5 pt-3 text-xs leading-relaxed text-cinza">
        Preços atualizados em {PRECOS_ATUALIZADOS_EM}. Pix com desconto; no cartão, parcelas de 2x a 9x conforme o
        modelo, com o valor total exibido antes da confirmação. Do iPhone 14 em diante, a troca do vidro traseiro é
        feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço.
        Garantia vitalícia exclusivamente contra descolamento da peça — não cobre trincas, quebras, quedas ou danos
        por impacto. Preços sujeitos a alteração sem aviso prévio.
      </p>
    </div>
  );
}
