import { useEffect, useState } from "react";

export default function CakeList() {

  const [cakes, setCakes] = useState<Cake[]>([])
  const [error, setError] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(true)

  type cakeType = "chocolate" | "strawberry" | "drummer"

  interface Cake {
    id: number;
    name: string;
    price: number;
    meret: number;
    fajta: cakeType;
    lactoseFree: boolean;
  }

  const API = "http://localhost:3000/cakes"

  useEffect(() => {
    const fetchCakes = async () => {
      try {
        const response = await fetch(API);
        if (!response.ok) {
          throw new Error(`Failed to fetch cakes: ${response.status}`);
        }
        const data: Cake[] = await response.json();
        setCakes(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something is wrong here"
        );
        console.error("Error fetching cakes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCakes();
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (loading) {
    return <div>Loading cakes...</div>;
  }

  return (
    <div className="cake-list">
      {cakes.length === 0 ? (
        <p>No cakes available.</p>
      ) :
        <>
          <h2>Cake List Here:</h2>
          {cakes.map((cake) => (
            <div key={cake.id} className="cake-item">
              <h3>{cake.name}</h3>
              <p>Price: {cake.price} Ft</p>
              <p>Size: {cake.meret} cm</p>
              <p>Type: {cake.fajta}</p>
              <p>Lactose Free: {cake.lactoseFree ? "Yes" : "No"}</p>
            </div>

          ))}
        </>
      }
    </div>
  );
}