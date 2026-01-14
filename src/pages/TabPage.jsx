import { useParams } from 'react-router-dom';
import { TABS } from '../api/apiConfig';
import { useFetchData } from '../hooks/useFetchData';
import { useState } from 'react';
import DataTable from '../components/DataTable';

const TabPage = () => {
  const { tabId } = useParams();
  const tab = TABS.find(t => t.id === tabId);
  const { data, loading } = useFetchData(tab?.endpoint);
  const [filter, setFilter] = useState('');

  const filteredData = data.filter(item =>
    Object.values(item).some(val =>
      String(val).toLowerCase().includes(filter.toLowerCase())
    )
  );

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">{tab?.label}</h2>

      <input
        value={filter}
        onChange={e => setFilter(e.target.value)}
        placeholder="Filter..."
        className="border px-3 py-2 rounded mb-4 w-72"
      />

      <DataTable
        tabId={tabId}
        data={filteredData}
        loading={loading}
      />
    </>
  );
};

export default TabPage;
