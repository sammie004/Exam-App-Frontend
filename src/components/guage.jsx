import React from 'react'
import '../css/Guage.css'

const Gauge = ({ value, max }) => {
  const percentage = (value / max) * 100
  return (
    <div className='gauge'>
      <svg viewBox='0 0 100 50'>
        <path
          d='M10,50 A40,40 0 0,1 90,50'
          fill='none'
          stroke='#e0e0e0'
          strokeWidth='8'
        />
        <path
          d='M10,50 A40,40 0 0,1 90,50'
          fill='none'
          stroke='#4caf50'
          strokeWidth='8'
          strokeDasharray={`${percentage * 1.26}, 252`}
        />
        <text x='50' y='45' textAnchor='middle' fontSize='12' fill='#333'>
          {value} / {max}
        </text>
      </svg>
    </div>
  )
}

export default Gauge
