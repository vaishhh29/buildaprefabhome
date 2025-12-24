import { Link } from "react-router-dom"

const categories = [
    { label: "1 BHK Designs", path: "/designs/categories/1bhk" },
    { label: "2 BHK Designs", path: "/designs/categories/2bhk" },
    { label: "3 & 4 BHK Designs", path: "/designs/categories/3-4bhk" },
    { label: "Studio Cottage", path: "/designs/categories/studio-cottage" },
    { label: "Single Room", path: "/designs/categories/single-room" },
    { label: "EcoEase Cabins", path: "/designs/categories/ecoease-cabins" },
    { label: "Bathroom Pods", path: "/designs/categories/bathroom-pods" },
    { label: "Wooden Cottage", path: "/designs/categories/wooden-cottage" },
]

export default function Dropdown() {
    return (
        <div className="dropdown">
            {categories.map((item) => (
                <Link key={item.path} to={item.path} className="dropdown-item">
                    {item.label}
                </Link>
            ))}
        </div>
    )
}
