import axios from 'axios';

export const fetchBlogPosts = () => async (dispatch) => {
  dispatch({ type: 'FETCH_BLOG_REQUEST' });

  try {
    const response = await axios.get(
      'https://dev.to/api/articles?username=mohamed_fathy_5fbdd59a420'
    );
    dispatch({
      type: 'FETCH_BLOG_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: 'FETCH_BLOG_FAILURE',
      payload: error.message,
    });
  }
};