import { useState } from "react";
import Heading from "../Components/Heading/Heading";
import LagerAndStandorteCard from "../Components/LagerAndStandorte/LargerAndStandorteCard";
import CreateWarehouseModal from "../Components/LagerAndStandorte/CreateWarehouseModal";
import { useLanguageStore } from "../store/useLanguageStore";
import { useWarehouses } from "../hooks/useWarehouses";
import { useCreateWarehouse } from "../hooks/useCreateWarehouse";
import Loader from "../Components/Loader";

const Lager = () => {
  const lang = useLanguageStore((state) => state.lang);
  const { data: warehouses = [], isLoading } = useWarehouses();
  const { mutate, isPending } = useCreateWarehouse();

  const [open, setOpen] = useState(false);

  const handleCreate = (data: { name: string; address: string }) => {
    mutate(data, {
      onSuccess: () => {
        setOpen(false);
      },
    });
  };

  if (isLoading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader />
    </div>
  );
}


  return (
    <div className="space-y-8">
      <Heading
        heading={lang === "german" ? "Lager & Standorte" : "Magazzini & Sedi"}
        text={
          lang === "german"
            ? "Übersicht über alle Standorte und Lagerbestände"
            : "Panoramica di tutte le sedi e delle scorte di magazzino"
        }
        buttonLabel={
          lang === "german" ? "Neues Lager" : "Nuovo magazzino"
        }
        onButtonClick={() => setOpen(true)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {warehouses.map((w: any) => (
          <LagerAndStandorteCard
            key={w.id}
            title={w.name}
            address={w.address}
            totalStock={w.stock}
            lowStock={w.stock < 10 ? w.stock : 0}
            isActive
          />
        ))}
      </div>

      <CreateWarehouseModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleCreate}
        isLoading={isPending}
      />
    </div>
  );
};

export default Lager;
