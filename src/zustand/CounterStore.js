import { create } from 'zustand';

export const useCounterStore = create((set) => ({
    ustoz: "Eshmat",
    talaba: "Umidjon",
    car: { model: "Malibu", color: "oq" },
    kinolar: ["Terminator", "Avatar", "Titanic"],



    setUstoz: (newTeacherName,newTalabaName)=> set(()=> ({
        ustoz: newTeacherName,
        talaba: newTalabaName
    }))

    
}))