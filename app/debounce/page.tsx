'use client'

import { useDebounce } from "@/hooks/useDebounce"
import { ProductItem } from "@/lib/types"
import { getProductsBySearch } from "@/server/actions"
import { ChangeEvent, useEffect, useState, useTransition } from "react"


export default function DebounceSearchPage() {
    const [phrase, setPhrase] = useState('')
    const [result, setResult] = useState<ProductItem[]>([])
    const debancedValue = useDebounce(phrase, 3000)

    const [isPending, startTransition] = useTransition()



    const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
        setPhrase(event.target.value)
    }

useEffect(() => {
  let ignore = false;

  const fetchData = async () => {
    const res = await getProductsBySearch(debancedValue);

    if (!ignore) {
      startTransition(() => {
        setResult(res);
      });
    }
  };

  if (debancedValue) {
    fetchData();
  }

  return () => {
    ignore = true;
  };
}, [debancedValue]);

    return (<>
        <input placeholder="typing" value={phrase} onChange={handleSearch} />
        {isPending && <div>...loading</div>}
        <ul>
            {result.map((product) => (
                <li className="flex flex-col border my-2" key={product.id}>
                    <span>{product.id}</span>
                    <span>{product.name}</span>
                    <span>{product.url}</span>
                    <span>{product.image}</span>
                </li>
            ))}
        </ul>
    </>)
}