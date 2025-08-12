import { useEffect, useState } from 'react'
import './App.css'
import Cards from './components/Cards'
import Filter from './components/Filter'
import Navbar from './components/Navbar'
import { filterData, apiUrl } from './data'
import Spinner from './components/Spinner'
import { toast } from 'react-toastify';

function App() {

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);

  async function fetchData() {
    setLoading(true);
    try{
      let response = await fetch(apiUrl);
      let output = await response.json();
      setCourses(output.data);
    }
    catch(error){
      toast.error("Something Went Wrong");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchData()
  },[])


  return (
    <div className='min-h-screen flex flex-col bg-emerald-900'>
      <div>
        <Navbar/>
      </div>

      <div>
        <div>
        <Filter filterData={filterData}
          category={category}
          setCategory={setCategory}
        />
        </div>
  
        <div className='w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]'>
          {
            loading ? (<Spinner/>) : (<Cards courses={courses} category={category}/>) 
          }
        </div>
      </div>
      
    </div>
  )
}

export default App
