import { SCREEN_CAMPAIGN_PRICES, formatBRL } from '@/data/prices/screen-campaign';

/**
 * Tabela estática completa da troca de tela (84 valores oficiais da campanha).
 * Renderização pura, sem hooks/rede — entra no HTML inicial do prerender,
 * substituindo o "Carregando modelos…" do seletor para robôs e leitores.
 *
 * Rótulo de parcelamento (decisão do dono, 2026-12-05): igual à campanha —
 * Pix com desconto; no cartão, 10x de R$ X (total R$ Y). Nunca "10x sem juros".
 */
export function StaticScreenPriceTable() {
  const models: string[] = [];
  for (const price of SCREEN_CAMPAIGN_PRICES) {
    if (!models.includes(price.model)) models.push(price.model);
  }
  return (
    <div id="tabela-completa" className="overflow-x-auto rounded-3xl border border-linha bg-musgo">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="px-5 pb-2 pt-5 text-left font-display text-lg font-extrabold text-gelo">
          Tabela completa — troca de tela por modelo
        </caption>
        <thead>
          <tr className="border-b border-linha text-xs uppercase tracking-wide text-cinza">
            <th scope="col" className="px-5 py-3">Modelo</th>
            <th scope="col" className="px-3 py-3">Tela</th>
            <th scope="col" className="px-3 py-3">Pix com desconto</th>
            <th scope="col" className="px-3 py-3">Cartão 10x</th>
            <th scope="col" className="px-5 py-3">Garantia</th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) =>
            SCREEN_CAMPAIGN_PRICES.filter((p) => p.model === model).map((price) => (
              <tr key={`${price.model}-${price.screen}`} className="border-b border-linha last:border-b-0">
                <th scope="row" className="px-5 py-2.5 font-semibold text-gelo">
                  {price.model}
                </th>
                <td className="px-3 py-2.5 text-nevoa">{price.screen}</td>
                <td className="px-3 py-2.5 font-semibold text-lima">
                  {price.pix === null ? 'Sob consulta' : formatBRL(price.pix)}
                </td>
                <td className="px-3 py-2.5 text-nevoa">
                  {price.installment === null || price.cardTotal === null
                    ? 'Sob consulta'
                    : `10x de ${formatBRL(price.installment)} (total ${formatBRL(price.cardTotal)})`}
                </td>
                <td className="px-5 py-2.5 text-nevoa">{price.warranty}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
      <p className="px-5 pb-5 pt-3 text-xs leading-relaxed text-cinza">
        Valores oficiais vigentes. Pix com desconto; no cartão, 10x com o valor total exibido antes da confirmação.
        Preços sujeitos a alteração sem aviso prévio.
      </p>
    </div>
  );
}
