import React, { useMemo, useState } from 'react';

// 5000 products
const products = Array.from({ length: 5000 }, (_, i) => `Product ${i + 1}`);

// 3. Badi list ko filter karna
function FilterList() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(0);

  const filtered = useMemo(() => {
    console.log('Filter chala');
    return products.filter((name) =>
      name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Jaise: 99"
      />
      <p>{filtered.length} products mile</p>
      <ul>
        {filtered.slice(0, 5).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <button onClick={() => setCart(cart + 1)}>Cart ({cart})</button>
    </>
  );
}

export default FilterList;
