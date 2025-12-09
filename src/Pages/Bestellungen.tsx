import { assets } from "../assets/assets"
import BestellungenCard from "../Components/Bestellungen/BestellungenCard"
import BestellungenTable from "../Components/Bestellungen/BestellungeTable"
import Heading from "../Components/Heading/Heading"

const Bestellungen = () => {
  return (
    <div className="space-y-6">
      <Heading heading="BestellungenCard" text="Verwalten Sie alle Bestellungen und den Versand"/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BestellungenCard title="Neue Bestellungen" productNumber={8} img={assets.Check}/>
        <BestellungenCard title="Zu kommissionieren" productNumber={3} img={assets.Product1}/>
        <BestellungenCard title="Versendet (heute)" productNumber={12} img={assets.Car}/>
      </div>
      <BestellungenTable/>

    </div>
  )
}

export default Bestellungen