import { useEffect, useState } from "react";
import { getCategories } from "../api/api";

function CategorySelect({ value, onChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Select Category</option>

      {categories.map((c) => (
        <option key={c.category_id} value={c.category_id}>
          {c.category_name} ({c.type})
        </option>
      ))}
    </select>
  );
}

export default CategorySelect;