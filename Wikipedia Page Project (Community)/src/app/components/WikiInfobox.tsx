interface InfoboxProps {
  image: string;
  title: string;
  data: { label: string; value: string }[];
}

export function WikiInfobox({ image, title, data }: InfoboxProps) {
  return (
    <div className="w-72 border border-[#a2a9b1] bg-[#f8f9fa] mb-4 float-right ml-4">
      <div className="bg-[#d3d3d3] p-2 text-center font-semibold">{title}</div>
      <div className="p-2">
        <img src={image} alt={title} className="w-56 mx-auto mb-2" />
      </div>
      <table className="w-full">
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="border-t border-[#a2a9b1]">
              <th className="bg-[#e8e8e8] p-2 align-top text-left">
                {item.label}
              </th>
              <td className="p-2">{item.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
