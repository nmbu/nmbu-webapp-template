import { Link, type LinkProps } from "@tanstack/react-router"

interface MenuLinkProps extends LinkProps {
  label: string
  icon: React.ReactNode
}

export default function MenuLink({ to, label, icon, ...props }: MenuLinkProps) {
  return (
    <Link
      to={to}
      activeProps={{
        className: "font-bold bg-sidebar-accent text-sidebar-accent-foreground"
      }}
      {...props}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}
