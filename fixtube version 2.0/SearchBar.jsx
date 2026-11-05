export default function SearchBar() {
  return (
    <form>
      <input type="search" placeholder="Suchen..." aria-label="Suchen" />
      <button type="submit">Suchen</button>
    </form>
  );
}