import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
    data :[],
    loading: false,
    selectedUser: null,   // for view & edit
    error: null,
    isFormOpen : false
};

//get Users
const getUsersreducer = (builder) =>{
    builder.
    addCase(getUsers.pending, (state,action)=>{
        state.loading = true;
    });
    builder.addCase(getUsers.fulfilled, (state, action)=>{
        state.data = action.payload;
        state.loading = false;
        state.isAddUserOpen = false;
    });
    builder.addCase(getUsers.rejected, (state, action)=>{
        state.loading = false;
        state.error = action.error.message;
    })
};


// add user
const addUserReducer = (builder)=>{
    builder
    .addCase(addUser.pending, (state) => {
    state.loading = true;
    state.error = null;
    })
    .addCase(addUser.fulfilled, (state, action) => {
    state.loading = false;
    state.data.push(action.payload);
    state.isFormOpen = false; // close form after success
    })
    .addCase(addUser.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload;
    })
};

// view user
const viewUserReducer = (builder)=>{
    builder
    .addCase(fetchUserById.pending, (state) => {
    state.loading = true;
    })
    .addCase(fetchUserById.fulfilled, (state, action) => {
    state.loading = false;
    state.selectedUser = action.payload;
    })
    .addCase(fetchUserById.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload;
    });
};

const updateUserReducer = (builder)=>{
    builder
    .addCase(updateUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(updateUser.fulfilled, (state, action) => {
      state.loading = false;

      // update in users list
      const index = state.data.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index !== -1) {
        state.data[index] = action.payload;
      }

      // update selected user
      state.selectedUser = action.payload;
    })
    .addCase(updateUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
};

//delete user
const deleteUserReducer = (builder)=>{
    builder
    .addCase(deleteUser.pending, (state) => {
    state.loading = true;
    })
    .addCase(deleteUser.fulfilled, (state, action) => {
    state.loading = false;
    state.data = state.data.filter(
        (user) => user.id !== action.payload
    );
    })
    .addCase(deleteUser.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload;
    });
};



const userSlice = createSlice({
    name:'user',
    initialState,
    reducers: {
        openAddUserForm: (state, action) => {
            state.isFormOpen = true;
        },
        closeAddUserForm: (state) =>{
            state.isFormOpen = false
        },
        clearSelectedUser: (state) => {
            state.selectedUser = null;
        },

    },
    extraReducers: (builder)=>{
        getUsersreducer(builder);
        addUserReducer(builder);
        viewUserReducer(builder);
        updateUserReducer(builder);
        deleteUserReducer(builder);
    }
});

export const getUsers = createAsyncThunk("users/get", async(_, { rejectWithValue })=>{
    try {
      const response = await axios.get("http://localhost:8080/users");
      return response.data; 
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
});

export const addUser = createAsyncThunk("users/add", async (user, {rejectWithValue})=>{
    try {
        const response = await axios.post("http://localhost:8080/user", user);
        return response.data; // newly created user
    } catch (error) {
        return rejectWithValue(
        error.response?.data || error.message
      );
    }
})

export const fetchUserById = createAsyncThunk("user/fetchUserId", async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`http://localhost:8080/user/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

export const updateUser = createAsyncThunk("users/update",
  async ({ id, user }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`http://localhost:8080/user/${id}`, user);
      return response.data; // updated user
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

export const deleteUser = createAsyncThunk ("users/delete", async(id, { rejectWithValue })=>{
    try {
      await axios.delete(`http://localhost:8080/user/${id}`);
      return id; 
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
})

export const {openAddUserForm, closeAddUserForm, clearSelectedUser}= userSlice.actions;
export default userSlice.reducer;