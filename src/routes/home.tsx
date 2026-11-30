import { Link } from "react-router";

export function meta() {
  return [
    { title: "Portfolio prototype" },
    {
      name: "description",
      content: "Placeholder homepage for the portfolio rebuild.",
    },
  ];
}

export default function HomePage() {
  return (
    <>
      <h1>Portfolio prototype</h1>
      <p>This placeholder tests the structure of the portfolio.</p>
      <h2>Selected work</h2>
      <Link to="/projects/example-project/">Example project</Link>
    </>
  );
}
