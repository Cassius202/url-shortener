import logo from "../../public/logo.png"
import routerImage from "../../public/router-small.png"

import {
  LayoutDashboard,
  Link2,
  BarChart3,
  Settings,
  PlusIcon,
} from 'lucide-react';


export const ASSETS = {
  logo, routerImage
}

export const navLinks = [
  {
    name: 'Home',
    href: '/',
  },
  {
    name: 'About',
    href: '/about',
  },
  {
    name: 'Contact',
    href: '/contact',
  }
];

export const IMAGES = {
  authDesignImage: 'https://images.unsplash.com/photo-1746421581906-b885ace82dfb?w=1200&auto=format&fit=crop&q=100&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHVybHxlbnwwfHwwfHx8MA%3D%3D',
}

export const dashboardLinks = [
  { 
    name: "Overview", 
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  { 
    name: "Add URL", 
    href: "/dashboard/add",
    icon: PlusIcon,
  },
  {
    name: "My URLs",
    href: "/dashboard/urls",
    icon: Link2,
  },
  { 
    name: "Analytics", 
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  { 
    name: "Settings", 
    href: "/dashboard/settings",
    icon: Settings,
  },
];