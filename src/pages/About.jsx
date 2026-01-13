import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
       </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=""/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo dignissimos animi, laborum ipsum voluptas natus ut commodi officiis qui corporis exercitationem fuga, ex nobis cupiditate ipsa veniam. Eveniet, necessitatibus autem!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse asperiores dignissimos maiores similique praesentium libero ex quaerat expedita, odio labore, optio quis facilis pariatur aliquam? Quam id quisquam saepe dolor.</p>
        <b className='tetx-gray-800'>Our Mission </b>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Pariatur fugit maxime, necessitatibus modi, inventore dolorum laudantium delectus assumenda provident distinctio nam aliquam nihil labore placeat sint. Modi ipsum voluptas quod.</p>

        </div>
        </div>

        <div className='text-xl py-4'>
          <Title text1={'WHY'} text2={'US'}/>
       </div>

       <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque fugiat in dolores fuga assumenda eveniet odit qui aperiam quod reprehenderit nostrum magnam, labore, consequatur laboriosam possimus a maiores veniam commodi!</p>
         <p></p>
        </div>

      <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, praesentium commodi atque placeat optio iusto, nostrum ab eius saepe odit ducimus! Expedita dolorem aspernatur eaque odit nisi adipisci quibusdam consequuntur!</p>
         <p></p>
        </div>
      
      <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci saepe enim repellendus reiciendis at blanditiis tenetur labore hic sequi culpa odio, commodi cumque ullam. Iusto nobis dolore neque minima voluptatum?</p>
         <p></p>
        </div>
      </div>

      <NewsletterBox/>
    </div>
  )
}

export default About
