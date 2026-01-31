import './App.css';
import Card from './components/Card';

const movies = [
  {
    "name": "Супермен",
    "stars": 4
  },
  {
    "name": "Одинокий странник",
    "stars": 0
  },
  {
    "name": "Зверополис 2",
    "stars": "не число"
  }
];

function App() {
  return (
    <ul className="cards">
      {movies.map((movie) => (
        <li className="card-item"><Card movie_name={movie.name} stars={movie.stars} /></li>
      ))}
    </ul>
  );
}

export default App
