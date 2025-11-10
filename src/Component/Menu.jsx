import React, { useState } from 'react'
import f1 from '../assets/f1.png'
import f2 from '../assets/f2.png'
import f3 from '../assets/f3.png'
import f4 from '../assets/f4.png'
import f5 from '../assets/f5.png'
import f6 from '../assets/f6.png'
import f7 from '../assets/f7.png'
import f8 from '../assets/f8.png'
import f9 from '../assets/f9.png'
import { FaShoppingCart } from 'react-icons/fa'

const Menu = () => {
  let menuItem = [
    {category:'Pizza', Name: 'Delicious Pizza', price:'$20', image:f1},
    {category:'Burger', Name: 'Tasty Burger', price:'$15', image:f2},
    {category:'Pizza', Name: 'Delicious Pizza', price:'$14', image:f3},
    {category:'Pasta', Name: 'Delicious Pasta', price:'$16', image:f4},
    {category:'Pizza', Name: 'Delicious Pizza', price:'$18', image:f6},
    {category:'Fries', Name: 'French Fries', price:'$10', image:f5},
    {category:'Burger', Name: 'Best Burger', price:'$11', image:f7},
    {category:'Burger', Name: 'Tasty Burger', price:'$12', image:f8},
    {category:'Pasta', Name: 'Delicious Pasta', price:'$16', image:f9},
  ]
  let category = ['All', 'Burger', 'Pizza', 'Pasta','Fries']
  let [active, setActive] = useState('All');
  let filterItem = active==='All'?menuItem:menuItem.filter(item=> item.category===active)
  return (
    <div className="menu p-12.5 text-center bg-[#f8f8f8]">
      <h2 className='font-[Brush_Script_MT] text-[48px] mb-7.5'>Our Menu</h2>
      <div className="mencat flex justify-center mb-7.5 max-md:flex-wrap">
        {category.map(category=>(
          <button key={category} className={active===category? 'active font-bold text-[#ffa500]':'bg-transparent border-none border text-[18px] my-0 mx-2.5 cursor-pointer text-black px-8 py-1.5 '} onClick={()=>setActive(category)}>{category}</button>
        ))}
      </div>
      <div className="menuitem grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
        {filterItem.map((item, ind)=>(
          <div className="menucard bg-[#1a1a1a] rounded-[10px] overflow-hidden shadow-md shadow-black text-white" key={ind}>
            <img src={item.image} alt={item.Name} className='w-[80%] h-50 m-auto'/>
            <div className="menu-card-content p-5">
              <h3 className='text-[20px] mb-2.5'>{item.Name}</h3>
              <p className='text-[14px] mb-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perspiciatis nemo asperiores quos suscipit? Placeat eum alias sit quod vero.</p>
              <div className="menuprice text-[18px] font-bold">{item.price}</div>
              <button className='w-full bg-[#ffa500] border-none mt-1.5 rounded-[50px] px-4 font-bold py-2 transition-all duration-300 ease-in-out cursor-pointer flex items-center justify-center gap-2 text-white hover:bg-[#ffa500]'>Order Now
                <FaShoppingCart/>
              </button>
             
            </div>
          </div>
        ))

        }
      </div>
    </div>
  )
}

export default Menu