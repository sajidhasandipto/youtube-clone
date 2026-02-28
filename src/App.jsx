
import CatagoryPills from './components/CatagoryPills'
import './index.css'
import PageHeader from './layouts/PageHeader'
import { useEffect, useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import Button from './components/Button'
import VideoGridItem from './components/VideoGridItem'
import Sidebar from './layouts/Sidebar'
import { SidebarProvider } from './context/SidebarContext'
import { fetchHomeVideos, fetchCategories } from './data/homeNew'

const API_KEY = 'AIzaSyB-K4clOcK7OYtv_n0L8KJ6OVuVCOZAMdc'


function App() {


  const [ videos, setVideos ] = useState([]);
  const [ categories, setCategories ] = useState([])

  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  useEffect(() => {
    async function loadData() {
      const videos_data = await fetchHomeVideos(API_KEY);
      const categories_data = await fetchCategories(API_KEY)
      setVideos(videos_data);
      setCategories(categories_data);
    }
    loadData();
  }, []);

  return (
    <SidebarProvider>
      <div className='max-h-screen flex flex-col' >
        <PageHeader />

        <div className='grid grid-cols-[auto_1fr] grow overflow-auto'>
          <div className='overflow-auto scrollbar-hidden overflow-x-hidden'>
            <Sidebar />
          </div>
          <div className='overflow-x-hidden px-8 pb-4'>
            <div className=' sticky top-0 bg-white z-10 pb-4'>
              <CatagoryPills categories={categories} selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
            </div>

            <div className='grid gap-4 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]'>
              {videos.map(video => (
                <VideoGridItem key={video.id} {...video} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}

export default App
