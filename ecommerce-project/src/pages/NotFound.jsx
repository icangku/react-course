import { Header } from "../components/Header";

export function NotFound({cart}) {
  return (
    <>
      <Header cart={cart}/>
      <div className="home-page">
        <h1>Page you're looking for is not found.</h1>
      </div>
    </>
  );
}