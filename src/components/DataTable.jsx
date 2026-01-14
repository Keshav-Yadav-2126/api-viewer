const DataTable = ({ data, loading }) => {
  if (loading) return <p>Loading...</p>;
  if (!data.length) return <p>No data available</p>;

  const formatIndianNumber = (value) => {
  if (value === null || value === undefined) return '-';
  const num = Number(value);
  if (isNaN(num)) return '-';

  return num.toLocaleString('en-IN');
};

  return (
    <table className="min-w-full bg-white border">
      <thead className="bg-gray-100">
        <tr>
          {Object.keys(data[0]).map(key => (
            <th
              key={key}
              className="px-4 py-2 text-left text-sm font-semibold"
            >
              {key}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="border-t">
            {Object.values(row).map((val, i) => (
              <td key={i} className="px-4 py-2 text-sm">
                {typeof val === 'number'
                  ? formatIndianNumber(val)
                  : String(val)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
