import { assets } from "../assets/assets";
import BestellungenCard from "../Components/Bestellungen/BestellungenCard";
import BestellungenTable from "../Components/Bestellungen/BestellungeTable";
import Heading from "../Components/Heading/Heading";
import { useLanguageStore } from "../store/useLanguageStore";
import { useOrdersInfo } from "../hooks/useOrdersInfo";
import Loader from "../Components/Loader";

const Bestellungen = () => {
  const lang = useLanguageStore((state) => state.lang);
  const { data, isLoading, isError } = useOrdersInfo();

  const headingTitle =
    lang === "german" ? "Bestellungen" : "Ordini";

  const headingText =
    lang === "german"
      ? "Verwalten Sie alle Bestellungen und den Versand"
      : "Gestisci tutti gli ordini e le spedizioni";

  const cardTitles = {
    new: lang === "german" ? "Neue Bestellungen" : "Nuovi ordini",
    packaging:
      lang === "german"
        ? "Zu kommissionieren"
        : "Da preparare",
    shipping:
      lang === "german"
        ? "Versendet (heute)"
        : "Spediti (oggi)",
  };

  if (isLoading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader />
    </div>
  );
}


  if (isError || !data) {
    return (
      <div className="p-6 text-red-600">
        Failed to load order statistics
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Heading heading={headingTitle} text={headingText} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BestellungenCard
          title={cardTitles.new}
          productNumber={data.new}
          img={assets.Check}
        />
        <BestellungenCard
          title={cardTitles.packaging}
          productNumber={data.packaging}
          img={assets.Product1}
        />
        <BestellungenCard
          title={cardTitles.shipping}
          productNumber={data.shipping}
          img={assets.Car}
        />
      </div>

      <BestellungenTable />
    </div>
  );
};

export default Bestellungen;
