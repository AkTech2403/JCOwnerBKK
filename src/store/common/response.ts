import {createSlice} from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'response',
  initialState: {success: false} as ResponseState,
  reducers: {
    setResponse: (state, {payload}: {payload: ResponseState}) => {
      return payload;
    },
  },
});

export const {setResponse} = slice.actions;

export default slice.reducer;

export interface ResponseState {
  message?: string;
  success?: boolean;
  status?: number;
}
