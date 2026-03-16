import Link from "next/link";

export default function Tile({ href, title, description }) {
  return (
    <Link href={href} className="tile">
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
    </Link>
  );
}
