import { useOutletContext } from "react-router-dom";

function Home() {
  const { search } = useOutletContext();

  if (!search) return <p>Search for a movie to get started</p>;

  return <p>Showing: {search.term}</p>;
}

export default Home;