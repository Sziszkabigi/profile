import { Link } from "react-router";

export function meta() {
  return [
    { title: "Example project | Portfolio prototype" },
    {
      name: "description",
      content: "Placeholder case study for testing the portfolio build.",
    },
  ];
}

export default function ExampleProjectPage() {
  return (
    <>
      <Link to="/">Back to portfolio</Link>
      <h1>Example project</h1>
      <p>This placeholder tests a standalone project case study.</p>
    </>
  );
}
