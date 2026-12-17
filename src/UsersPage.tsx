import { useState, useEffect } from "react";
import { fetchUsers, UsersResponse } from "./api/users";

const useDebounceValue = (delay, query)=>{
   const [debounceValue, setDebounceValue] = useState('');
   useEffect(()=>{
        const interval = setTimeout(()=>{
          setDebounceValue(query);
        },delay)
        return ()=>clearInterval(interval);
   },[delay,query])
   return debounceValue;
}

export default function UsersPage() {
  const [result, setResult] = useState<UsersResponse | null>(null);
  const [userData,setUserData] = useState([]);
  const [error,setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const params = new URLSearchParams(window.location.search);
  const searchParam = params.get("search"); 
  const [searchQuery, setSearchQuery] = useState<string>(searchParam || ''); 
  const delay= 300;
  const debounceQuery = useDebounceValue(delay, searchQuery);


 const fetchUserFromQuery = ( page = 1)=>{
  console.log("debounceQuery",debounceQuery,page)
  try{
      setLoading(true);
      const abortControler = new AbortController();
      const result = fetchUsers(debounceQuery, page, abortControler.signal).then((data)=>{
        setUserData(data);
      })

    }catch(error){
      if(error?.type === "AbortError") return;
       setError(error?.message || "Api failed");
    }finally{
         setLoading(false);
    }
 }

  useEffect(()=>{
    fetchUserFromQuery();
  },[debounceQuery]);


  const onSearch = (e)=>{
    const query = e.target.value
     setSearchQuery(query);
    const url = new URL(window.location.href);
    url.searchParams.set("search", query);
    window.history.pushState({}, "", url);
  }

  const onClickPrevious = ()=>{
    if(userData.page > 1){
     fetchUserFromQuery(userData.page -1);
    }
  }
  const onClickNext = ()=>{
    if(userData.page === userData.totalPages) return;

    fetchUserFromQuery(userData.page + 1);
  }


  const filteredData = result?.data.filter((res)=>res.name.includes(searchQuery)) || [];

  return (
    <section>
      <input onChange={onSearch} value={searchParam}/>
      {loading && !error && <div>Loading.........</div>}
      {error && !loading && <div>{error}</div>}
      {error && !loading && <div>{error}</div>}
      { userData.data && (
        <ul>
          {userData.data.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email}) {user.role}
            </li>
          ))}
        </ul>
      )}

    <button onClick={onClickPrevious}>Previous</button> 
    <button  onClick={onClickNext}>Next</button>
    <div>Page {userData.page} of {userData.totalPages}</div>
    <div>Total User: {userData.total || 0}</div>
    </section>
  );
}
