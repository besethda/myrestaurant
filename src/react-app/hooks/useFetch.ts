import { useState, useEffect } from "react";

export const useFetch = <T>(url:string, body?:string) => {
  const [result, setResult] = useState<{ url:string, data?: T, error?: string}>()

  useEffect(()=> {
    let ignoreRequest = false
    const fetchContent = async () => {
      try {
        const res = await fetch(url, body ? {method: "POST", headers: {"Content-Type": "application/json"}, body } : undefined)
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        const json = (await res.json() as T)
        if(!ignoreRequest){
          setResult({url, data: json})
        }
      } catch (error) {
        if (!ignoreRequest) setResult({ url, error: String(error) });
      }
    }
    fetchContent()
    return ()=> {
      ignoreRequest = true
    }
  }, [url, body])
  return result
}