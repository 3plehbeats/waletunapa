import React, { useEffect, useState } from 'react';
const slides=[
  { img:'https://source.unsplash.com/800x400/?protest,nigeria', text:'Fight for Justice' },
  { img:'https://source.unsplash.com/800x400/?activism,nigeria', text:'Raise Your Voice' },
  { img:'https://source.unsplash.com/800x400/?democracy,nigeria', text:'Demand Accountability' },
  { img:'https://source.unsplash.com/800x400/?people,power,nigeria', text:'Join the Movement' }
];
export default function HeroSlider(){
  const [index,setIndex]=useState(0);
  useEffect(()=>{const interval=setInterval(()=>setIndex(prev=>(prev+1)%slides.length),5000); return ()=>clearInterval(interval);},[]);
  return (
    <div style={{position:'relative',width:'100%',height:'400px'}}>
      <img src={slides[index].img} alt='slide' style={{width:'100%',height:'100%',objectFit:'cover'}}/>
      <h2 style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',color:'white',textShadow:'2px 2px 4px black'}}>{slides[index].text}</h2>
    </div>
  );
}
