import { Header } from "../components/Header";

export function NotFound() {
  return (
    <>
      <Header/>
      <div className="home-page">
        <h1>Page you're looking for is not found.</h1>
      </div>
    </>
  );
}