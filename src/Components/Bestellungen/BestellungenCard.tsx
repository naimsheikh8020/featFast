type BestellungenCardProps = {
  img: string;
  title: string;
  productNumber: number | string;
};

const BestellungenCard = ({
  img,
  title,
  productNumber,
}: BestellungenCardProps) => {
  return (
    <div className="flex justify-between p-8 bg-white rounded-xl shadow-sm">
      <div className="flex flex-col">
        <p className="text-gray-500 mt-2">{title}</p>
        <h2 className="mt-2 text-xl font-bold">{productNumber}</h2>
      </div>
      <img  className="w-16 h-16" src={img} alt={title} />
    </div>
  );
};

export default BestellungenCard;
