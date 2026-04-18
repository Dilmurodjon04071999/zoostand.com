import React from 'react'
import { useCounterStore } from './zustand/CounterStore'

export default function B() {
    const {talaba, car, kinolar} = useCounterStore()
  return (
      <div>
          talaba:{talaba}
          car:{car.color}
          kinolar:{kinolar.join(", ")}


    </div>
  )
}
