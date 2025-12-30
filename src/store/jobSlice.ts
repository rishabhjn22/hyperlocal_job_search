import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

interface Job {
    _id: string;
    title: string;
    description: string;
    category: string;
    payRate: { amount: number; period: string };
    location: { address: string; coordinates: number[] };
    employer: { _id: string; name: string; companyName?: string };
    createdAt: string;
}

interface JobState {
    jobs: Job[];
    myJobs: Job[];
    loading: boolean;
    error: string | null;
}

const initialState: JobState = {
    jobs: [],
    myJobs: [],
    loading: false,
    error: null,
};

// Async Thunks
export const fetchJobs = createAsyncThunk(
    'jobs/fetchJobs',
    async (filters: any, { rejectWithValue }) => {
        try {
            const response = await api.get('/jobs', { params: filters });
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'Failed to fetch jobs');
        }
    }
);

export const createJob = createAsyncThunk(
    'jobs/createJob',
    async (jobData: any, { rejectWithValue }) => {
        try {
            const response = await api.post('/jobs', jobData);
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'Failed to create job');
        }
    }
);

export const fetchMyJobs = createAsyncThunk(
    'jobs/fetchMyJobs',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/jobs/myjobs');
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response.data.message || 'Failed to fetch my jobs');
        }
    }
);


const jobSlice = createSlice({
    name: 'jobs',
    initialState,
    reducers: {
        clearJobError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        // Fetch Jobs
        builder.addCase(fetchJobs.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchJobs.fulfilled, (state, action) => {
            state.loading = false;
            state.jobs = action.payload;
        });
        builder.addCase(fetchJobs.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // Create Job
        builder.addCase(createJob.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(createJob.fulfilled, (state, action) => {
            state.loading = false;
            state.jobs.unshift(action.payload); // Add to local list immediately
            state.myJobs.unshift(action.payload);
        });
        builder.addCase(createJob.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // Fetch My Jobs
        builder.addCase(fetchMyJobs.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchMyJobs.fulfilled, (state, action) => {
            state.loading = false;
            state.myJobs = action.payload;
        });
        builder.addCase(fetchMyJobs.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
    },
});

export const { clearJobError } = jobSlice.actions;
export default jobSlice.reducer;
