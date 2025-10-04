import { configureStore } from '@reduxjs/toolkit';
import quoteReducer from './reducers/quoteReducer';
import projectsReducer from './reducers/projectsReducer';
import blogReducer from './reducers/blogReducer'; 

const store = configureStore({
  reducer: {
    quote: quoteReducer,
    projects: projectsReducer,
    blog: blogReducer, 
  },
});

export default store;