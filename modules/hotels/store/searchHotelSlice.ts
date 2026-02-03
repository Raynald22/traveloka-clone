import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface SearchHotelState {
    viewMode: 'list' | 'grid';
}

const initialState: SearchHotelState = {
    viewMode: 'list',
};

export const searchHotelSlice = createSlice({
    name: "searchHotel",
    initialState,
    reducers: {
        setViewMode: (state, action: PayloadAction<'list' | 'grid'>) => {
            state.viewMode = action.payload;
        },
    },
});

export const { setViewMode } = searchHotelSlice.actions;

export default searchHotelSlice.reducer;
