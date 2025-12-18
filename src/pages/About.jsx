import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
          <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Forever is a modern clothing brand built on the belief that style should be timeless, confident, and accessible to everyone. We focus on creating high-quality apparel that blends contemporary fashion with everyday comfort, ensuring each piece feels as good as it looks. From casual essentials to standout designs, our collections are thoughtfully crafted to help you express your individuality—every day, effortlessly.</p>
          <p>At Forever, we are committed to quality, affordability, and customer satisfaction. We carefully select fabrics, pay attention to detail, and follow ethical practices to deliver clothing that lasts beyond trends. Our mission is to inspire confidence through fashion and create a brand that stays with you—not just for a season, but forever.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission at Forever is to create timeless, high-quality clothing that empowers individuals to feel confident, comfortable, and authentic in their everyday lives. We strive to blend modern design with lasting value, offering fashion that goes beyond trends while remaining accessible and responsibly made. Through continuous innovation, attention to detail, and a customer-first mindset, we aim to build a brand that inspires self-expression and stands the test of time.</p>
          </div>
      </div>
      <div className='text-xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
           <b>Quality Assurance:</b>
           <p className='text-gray-600'>Quality Assurance at Forever is driven by our commitment to excellence in every detail. From selecting premium fabrics to performing careful inspections, we ensure each garment meets our standards for comfort, durability, and fit before reaching you.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
           <b>Convenience:</b>
           <p className='text-gray-600'>Convenience at Forever is designed to make your shopping experience smooth and hassle-free. Our user-friendly platform, secure checkout process, and reliable delivery services allow you to shop with ease and confidence anytime.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
           <b>Exceptional Customer Service:</b>
           <p className='text-gray-600'>Exceptional Customer Service at Forever is rooted in care, responsiveness, and trust. Our dedicated team is always ready to assist with inquiries, orders, and support, ensuring every interaction is positive and satisfying.</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About
