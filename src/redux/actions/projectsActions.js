import axios from 'axios';

export const fetchProjects = () => async (dispatch) => {
  dispatch({ type: 'FETCH_PROJECTS_REQUEST' });

  try {
    const response = await axios.get(
      'https://api.github.com/users/mohamedfathy22987653421-create/repos'
    );
    dispatch({
      type: 'FETCH_PROJECTS_SUCCESS',
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: 'FETCH_PROJECTS_FAILURE',
      payload: error.message,
    });
  }
};