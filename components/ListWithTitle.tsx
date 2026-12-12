import Link from "next/link";


interface IListWithTitleProps {
  title: string;
  dataList: {
    name: string;
    href: string;
  }[];
}

function ListWithTitle({ title, dataList }: IListWithTitleProps) {
  return (
    <div className="space-y-2">
      <h6 className="text-primary font-semibold text-sm">{title}</h6>
      <ul className="space-y-1 font-normal text-secondary">
        {dataList.map((item, index) => (
          <li key={index}>
            <Link href={item.href} className="text-sm">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListWithTitle;
