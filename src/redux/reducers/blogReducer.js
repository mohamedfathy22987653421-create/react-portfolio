const initialState = {
  posts: [],
  loading: false,
  error: null,
};

const blogReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_BLOG_REQUEST':
      return { ...state, loading: true, error: null };
    case 'FETCH_BLOG_SUCCESS':
      return { ...state, loading: false, posts: action.payload };
    case 'FETCH_BLOG_FAILURE':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default blogReducer;