import { useLanguageStore } from "../../store/useLanguageStore";
import { assets } from "../../assets/assets";

type LabelKey =
  | "currentBalance"
  | "totalRevenue"
  | "nextPayout"
  | "recentPayout"
  | "reserveAmount";

interface Props {
  labelKey: LabelKey;
  value: number;
  subText?: string;
}

const RevenueCard = ({ labelKey, value, subText }: Props) => {
  const lang = useLanguageStore((state) => state.lang);

  const labels: Record<LabelKey, string> = {
    currentBalance:
      lang === "german" ? "Aktueller Kontostand" : "Saldo attuale",
    totalRevenue:
      lang === "german"
        ? "Gesamtumsatz App-Service"
        : "Entrate totali app",
    nextPayout:
      lang === "german"
        ? "Nächste Auszahlung (Geplant)"
        : "Prossimo pagamento (programmato)",
    recentPayout:
      lang === "german"
        ? "Letzte Auszahlung"
        : "Pagamenti recenti",
    reserveAmount:
      lang === "german" ? "Reservebetrag" : "Importo di riserva",
  };

  const formattedValue = new Intl.NumberFormat(
    lang === "german" ? "de-DE" : "it-IT",
    {
      style: "currency",
      currency: "EUR",
    }
  ).format(value);

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-4">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 mb-4">
        <img
          src={assets.Currency}
          alt="Currency"
          className="w-full h-full"
        />
      </div>

      <p className="text-sm text-gray-500 mb-1">
        {labels[labelKey]}
      </p>

      <h3 className="text-xl font-semibold text-gray-900">
        {formattedValue}
      </h3>

      <p className="text-sm text-gray-400 mt-2">
        {subText ?? "-"}
      </p>
    </div>
  );
};

export default RevenueCard;
