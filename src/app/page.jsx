import Link from "next/link"
export default function Home() {
  return (
    <>
      <div>
        <div className="text-green-500 bg-amber-300 text-3xl fon">
          Hello this is First Next js project
        </div>
        <Link href={"/Home"}>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-3xl">Navigate to Home</button>
        </Link>
        <Link href={"/About"}>
          <button className="bg-pink-500 text-white px-4 py-2 rounded-3xl">Navigate to About</button>
        </Link>
      </div>
    </>
  );
}
