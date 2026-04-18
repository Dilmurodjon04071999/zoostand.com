import { useCounterStore } from './zustand/CounterStore'

export default function C() {
    const {setUstoz} = useCounterStore()
  return (
    <div>
        <h1>C</h1>
            <button
                onClick={
                setUstoz("John Doe", "Jane Smith")
            }
            >
                
                Ustozni o'zgartirish
            </button>
    </div>
  )
}
