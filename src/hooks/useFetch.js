import {useEffect, useState} from "react";

function useFetch(url){
  const[data, setData]=useState([]);
  const[loading, setLoading]=useState(true);
  const[error, setError]=useState("");
  useEffect(()=>{
    let ignore = false;
    const fetchData = async()=>{
      try{
        setLoading(true);
        setError("");
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("failed");}
        const result = await response.json();
        if (!ignore){
          setData(result.users || []);}} catch (err) {
        if (!ignore){
          setError(err.message || "something went wrong");}} finally{
        if (!ignore){
          setLoading(false);}}};
    fetchData();
    return()=>{ignore = true;};}, [url]);
  return { data, loading, error };}

export default useFetch;