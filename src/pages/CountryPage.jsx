import { useParams, useNavigate } from 'react-router-dom'
import useCountry from '../hooks/useCountry'

function CountryPage() {
  const { code } = useParams()
  const navigate = useNavigate()

  const { country, loading, error } =
    useCountry(code)

  if (loading) {
    return (
      <p className="home__status">
        Loading...
      </p>
    )
  }

  if (error) {
    return (
      <p className="home__status home__status--error">
        {error}
      </p>
    )
  }

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A'

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((currency) => currency.name)
        .join(', ')
    : 'N/A'

  return (
    <div className="country-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="country-detail">
        <img
          src={country.flags?.svg}
          alt={country.name?.common}
          className="country-detail__flag"
        />

        <div className="country-detail__content">
          <h1>{country.name?.common}</h1>

          <p>
            <strong>Official Name:</strong>{' '}
            {country.name?.official}
          </p>

          <p>
            <strong>Population:</strong>{' '}
            {country.population?.toLocaleString()}
          </p>

          <p>
            <strong>Region:</strong>{' '}
            {country.region}
          </p>

          <p>
            <strong>Sub Region:</strong>{' '}
            {country.subregion ?? 'N/A'}
          </p>

          <p>
            <strong>Capital:</strong>{' '}
            {country.capital?.[0] ?? 'N/A'}
          </p>

          <p>
            <strong>Languages:</strong>{' '}
            {languages}
          </p>

          <p>
            <strong>Currencies:</strong>{' '}
            {currencies}
          </p>

          <p>
            <strong>Border Countries:</strong>{' '}
            {country.borders?.join(', ') ?? 'None'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default CountryPage