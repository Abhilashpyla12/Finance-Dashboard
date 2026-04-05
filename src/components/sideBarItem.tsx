export default function SideBarItem({
  Icon,
  text,
  clicked = false,
  onClick,
}: {
  Icon: string;
  text: string;
  clicked?: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center space-x-3 p-2 rounded cursor-pointer transition-all my-1 hover:scale-101 ${clicked ? "bg-green-600" : "hover:bg-blue-700"}`}
    >
      <div className=" justify-center items-center">
        <img src={Icon} alt={`${text} icon`} width={20} height={20} />
      </div>
      <p>{text}</p>
    </div>
  );
}
