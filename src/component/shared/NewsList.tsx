"use client"
import { datafactch } from '@/lib/FacthData'
import { News } from '@/type/news'
import React, { useEffect, useState } from 'react'
import NewsCard from './NewsCard'

function NewsList() {
    const [news, setNews]= useState<News>([])
    const [search, setsearch] = useState<string>("")
    const [catagori, setcatagori] = useState<string>("")
    useEffect(()=>{
        const fatchdata = async()=>{
            const data =await datafactch(catagori,search)
            setNews(data)
        }
        fatchdata()
    },[catagori,search])
  return (
    <div>
        <div className=''>
            {
                news.map((items: News)=>(
                    
                    <NewsCard key={items?.id} items={items}/>
                ))
            }
        </div>

    </div>
  )
}

export default NewsList