import Link from "next/link";

export default function header() {
    return (       
        <nav className="p-5 flex justify-left">
            <ul style={{ display: "flex", gap: "1rem", listStyle: "none" }}>
                <li>
                    <Link href="/">
                        <h1 className="transition-colors duration-300 hover:text-blue-500 text-2xl font-bold">Home</h1>
                    </Link>
                </li>
               { /*
                <li>
                    <Link href="/projects">
                        <h1 className="transition-colors duration-300 hover:text-blue-500 text-2xl font-bold">Projects</h1>
                    </Link>
                </li>
                <li>
                    <Link href="/hobbies">
                        <h1 className="transition-colors duration-300 hover:text-blue-500 text-2xl font-bold">Hobbies</h1>
                    </Link>
                </li>
                */}
            </ul>
        </nav> 
    );
}
