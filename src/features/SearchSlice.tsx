import { createSlice, type PayloadAction } from '@reduxjs/toolkit'


const initialState = {
    allComponents : [] as string[],
}


    const searchSlice = createSlice({
        name : "searching",
        initialState,
        reducers:{
            SearchingData : (state,action : PayloadAction<string[]>)=>{
                state.allComponents = action.payload
            }
        }
    })


export const {SearchingData} = searchSlice.actions
export default searchSlice.reducer