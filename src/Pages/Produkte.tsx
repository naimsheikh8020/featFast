import { useState } from "react";
import Heading from "../Components/Heading/Heading";
import ProdukteTable from "../Components/Produkte/ProdukteTable";
import ProduktFormModal from "../Components/Produkte/ProduktFormModal";

const Produkte = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-8">
      <Heading
        heading="Produkte"
        text="Verwalten Sie Ihr Schuhsortiment für Online und Lokal"
        buttonLabel="Neues Produkt"
        onButtonClick={() => setOpen(true)}
      />

      <ProdukteTable />

      {open && <ProduktFormModal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Produkte;
