import Heading from "../Components/Heading/Heading";
import LagerAndStandorteCard from "../Components/LagerAndStandorte/LargerAndStandorteCard";
import { useLanguageStore } from "../store/useLanguageStore";


const Lager = () => {
  
  const lang = useLanguageStore((state) => state.lang);
  
  return (
    <>
      <div className="space-y-8">
        <Heading heading={lang === "german" ? "Lager & Standorte" : "Magazzini & Sedi"}
        text={
          lang === "german"
            ? "Übersicht über alle Standorte und Lagerbestände"
            : "Panoramica di tutte le sedi e delle scorte di magazzino"
        }/>
        <LagerAndStandorteCard
  title="Hauptfiliale"
  address="Hauptstraße 123, 80331 München"
  totalStock={842}
  lowStock={12}
  isActive={true}
/>

      </div>
    </>
  )
}

export default Lager