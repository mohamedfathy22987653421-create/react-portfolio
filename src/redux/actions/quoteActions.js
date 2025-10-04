import axios from 'axios';

export const fetchQuote = () => async (dispatch) => {
  dispatch({ type: 'FETCH_QUOTE_REQUEST' });

  try {
    const response = await axios.get('https://zenquotes.io/api/random');
    const quoteData = response.data[0];
    dispatch({
      type: 'FETCH_QUOTE_SUCCESS',
      payload: {
        content: quoteData.q,
        author: quoteData.a,
      },
    });
  } catch (error) {
    dispatch({
      type: 'FETCH_QUOTE_FAILURE',
      payload: error.message,
    });
  }
};