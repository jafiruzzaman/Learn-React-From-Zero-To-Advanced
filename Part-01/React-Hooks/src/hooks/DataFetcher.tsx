import { useEffect, useState } from "react";

interface TodoProps {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
const DataFetcher = () => {
  const [data, setData] = useState<TodoProps>({
    userId: 0,
    id: 0,
    title: "",
    completed: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchedData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos/1",
        );
        if (!response.ok) {
          throw new Error("Failed to fetch Data");
        }
        const res = await response.json();
        setData(res);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchedData();
  }, []);

  if (loading) return <p className="text-blue-500 font-semibold">Loading...</p>;
  if (error)
    return <p className="text-red-500 font-semibold">Error: {error}</p>;

  return (
    <div>
      {data && (
        <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
          <h2 className="font-bold text-lg mb-2">{data.title}</h2>
          <p className="text-gray-600">
            Status: {data.completed ? "Completed ✅" : "Pending ⏳"}
          </p>
        </div>
      )}
    </div>
  );
};

export default DataFetcher;
