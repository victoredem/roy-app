import { create } from 'zustand';

interface userState {
    email: string;
    firstName: string;
    lastName: string;
    user:{
        userName:string;
        profilePicture:string;
        age: number;
        email: string;
        isVerified: boolean;
    };
    
    products: [];
    
    updateEmail: (value: string) => void;
     updatefirstName: (value: string) => void;
      updatelastName: (value: string) => void;
     updateProducts: (value: []) => void;
}
    
    export const useUser = create<userState>((set) => ({
    email: "",
    firstName: "",
    lastName: "",
    user: { 
        userName:"",
        profilePicture:"",
        age: 0,
        email:"",
        isVerified:false,
    },
    
    products:[],
    updateEmail: (value: string) => set({email: value }),
    updatefirstName: (value: string) => set({firstName: value }),
    updatelastName: (value: string) => set({lastName : value }),
    updateProducts: (value: []) => set({products : value }),
}));
