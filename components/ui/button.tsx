import { Icon } from 'lucide-react';
import React from 'react'

interface ButtonProps{
  title:string;
onPress:()=>void;
classname?:string;
icon?:React.ComponentType<{size?:number}>
}

export default function Button({title,onPress,classname,icon:Icon}:ButtonProps) {
  return (
    <button 
    className={`flex items-center justify-center spacex-2-px-4 font-semibold rounded-md ${classname}`}
    onClick={onPress}>
    {Icon && <Icon size={20} />}
  <span>{title}</span>
    </button>
  )
}
