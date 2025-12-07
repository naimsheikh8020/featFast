import type { JSX } from "react";

interface HeadingProps {
  heading: string;
  text: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

const Heading = ({
  heading,
  text,
  buttonLabel,
  onButtonClick,
}: HeadingProps): JSX.Element => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">{heading}</h1>
        <p className="text-base text-gray-600 mt-2">{text}</p>
      </div>

      {buttonLabel && (
        <button
          onClick={onButtonClick}
          className="px-4 py-2 text-sm font-medium cursor-pointer bg-orange-400 text-white rounded hover:opacity-90"
        >
          {buttonLabel}
        </button>
      )}
    </div>
  );
};

export default Heading;
