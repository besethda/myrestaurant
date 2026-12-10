import { useState, useEffect } from "react";

export const useFetch = <T>(url:string) => {
  const [result, setResult] = useState<{ url:string, data?: T, error?: string}>()

  useEffect(()=> {
    let ignoreRequest = false
    const fetchContent = async () => {
      try {
        const res = await fetch(url)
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
  }, [url])
  return result
}