import React from 'react'
import newslist from './../../component/newslist';
import NewsList from '@/component/shared/NewsList';

function page() {
  
  return (
    <div>
        <div className='py-8'>
          <p className=' text-2xl first-letter:uppercase'>latest news </p>
          <NewsList/>
        </div>
    </div>
  )
}

export default page