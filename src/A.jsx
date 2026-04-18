import React from 'react'
import { useCounterStore } from './zustand/CounterStore'

export default function A() {
    const {ustoz} = useCounterStore()
  return (
    <div>
        ustoz:{ustoz}
    </div>
  )
}
