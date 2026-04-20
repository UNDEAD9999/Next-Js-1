import Link from "next/link"
export default function page() {
    return (
        <>
            <div>About</div>
            <Link href={"/Home"}>
                <button className="bg-pink-500 text-white px-4 py-2 rounded-3xl">Navigate to Home</button>
            </Link>
        </>
    )
}

