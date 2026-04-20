import Link from "next/link"
export default function page() {
    return (
        <>
            <div>Home</div>
            <Link href={"/About"}>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-3xl">Navigate to About</button>
            </Link>
        </>
    )
}
