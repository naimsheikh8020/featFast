import Heading from "../Components/Heading/Heading";
import LagerAndStandorteCard from "../Components/LagerAndStandorte/LargerAndStandorteCard";
import { useLanguageStore } from "../store/useLanguageStore";

const Lager = () => {
  const lang = useLanguageStore((state) => state.lang);
  const branches = [
  {
    id: 1,
    title: "Hauptfiliale",
    address: "Hauptstraße 123, 80331 München",
    totalStock: 842,
    lowStock: 12,
    isActive: true,
  },
  {
    id: 2,
    title: "Filiale Nord",
    address: "Nordring 45, 80807 München",
    totalStock: 567,
    lowStock: 8,
    isActive: true,
  },
  {
    id: 3,
    title: "Filiale Ost",
    address: "Ostbahnhofstraße 56, 81667 München",
    totalStock: 423,
    lowStock: 15,
    isActive: true,
  },
  {
    id: 101,
    title: "Filiale Ost",
    address: "Ostbahnhofstraße 56, 81667 München",
    totalStock: 423,
    lowStock: 15,
    isActive: true,
  },
  {
    id: 100,
    title: "Filiale Ost",
    address: "Ostbahnhofstraße 56, 81667 München",
    totalStock: 423,
    lowStock: 15,
    isActive: true,
  },

];

  return (
    <>
      <div className="space-y-8">
        <Heading
          heading={lang === "german" ? "Lager & Standorte" : "Magazzini & Sedi"}
          text={
            lang === "german"
              ? "Übersicht über alle Standorte und Lagerbestände"
              : "Panoramica di tutte le sedi e delle scorte di magazzino"
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3
                place-items-center md:place-items-start">
  {branches.map((branch) => (
    <LagerAndStandorteCard
      key={branch.id}
      title={branch.title}
      address={branch.address}
      totalStock={branch.totalStock}
      lowStock={branch.lowStock}
      isActive={branch.isActive}
    />
  ))}
</div>

      </div>
    </>
  );
};

export default Lager;
