import downArrow from ".././assets/svgs/down-arrow.svg";
import upArrow from ".././assets/svgs/up-arrow.svg";

export function Card({
  title,
  value,
  percentage,
  isIncrease,
}: {
  title: string;
  value: string;
  percentage: string;
  isIncrease: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-white p-4 shadow hover:transition-transform hover:duration-200 hover:scale-101 hover:cursor-pointer">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
      <div className="flex gap-2  items-center justify-start">
        {isIncrease ?
          <img
            src={upArrow}
            alt="Increase"
            className="w-4 h-4 inline-block mr-1"
          />
        : <img
            src={downArrow}
            alt="Decrease"
            className="w-4 h-4 inline-block mr-1"
          />
        }
        <p
          className={`text-sm ${isIncrease ? "text-green-500" : "text-red-500"}`}
        >
          {percentage} {isIncrease ? "increase" : "decrease"}
        </p>
      </div>
    </div>
  );
}
