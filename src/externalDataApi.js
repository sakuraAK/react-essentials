const QUOTE_API_URL = 'http://localhost:3001/api/quote-of-the-day';

export async function loadQuoteOfTheDay() {
  try {
    const response = await fetch(QUOTE_API_URL)
    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Unable to load quote of the day.')
    }

    return result
  } catch (error) {
    return { error: error.message || 'Unable to load quote of the day.' }
  }
}
