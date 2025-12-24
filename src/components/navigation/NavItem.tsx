import { Link } from "react-router-dom"

interface NavItemProps {
  to: string
  label: string
  onClick?: () => void
}

export default function NavItem({ to, label, onClick }: NavItemProps) {
  return (
    <Link to={to} className="nav-item" onClick={onClick}>
      {label}
    </Link>
  )
}
