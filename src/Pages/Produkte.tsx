import { useState } from "react";
import Heading from "../Components/Heading/Heading";
import ProdukteTable from "../Components/Produkte/ProdukteTable";
import ProduktFormModal from "../Components/Produkte/ProduktFormModal";
import { useLanguageStore } from "../store/useLanguageStore";

const Produkte = () => {
  const [open, setOpen] = useState(false);
  const lang = useLanguageStore((state) => state.lang);

  const headingTitle = lang === "german" ? "Produkte" : "Prodotti";

  const headingText =
    lang === "german"
      ? "Verwalten Sie Ihr Schuhsortiment für Online und Lokal"
      : "Gestisci il tuo assortimento di scarpe per online e negozio";

  const buttonLabel =
    lang === "german" ? "Neues Produkt" : "Nuovo prodotto";

  return (
    <div className="space-y-8">
      <Heading
        heading={headingTitle}
        text={headingText}
        buttonLabel={buttonLabel}
        onButtonClick={() => setOpen(true)}
      />

      <ProdukteTable />

      {open && <ProduktFormModal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Produkte;
