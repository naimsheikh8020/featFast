import Heading from "../Components/Heading/Heading"
import ProdukteTable from "../Components/Produkte/ProdukteTable";

const Produkte = () => {
  const handleAddProduct = () => {
    console.log("Add product clicked");
  };
  return (
    <div className="space-y-8">
      <Heading heading="Produkte"
        text="Verwalten Sie Ihr Schuhsortiment für Online und Lokal"
        buttonLabel="Neues Produkt"
        onButtonClick={handleAddProduct}/>
      <ProdukteTable/>
    </div>
  )
}

export default Produkte