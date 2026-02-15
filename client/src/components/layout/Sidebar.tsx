import { cn } from "@/lib/utils";
import logoImage from "@assets/Gemini_Generated_Image_dg8421dg8421dg84-removebg-preview_1765375925016.png";
import { 
  LayoutDashboard, 
  ChevronRight, 
  ChevronDown, 
  Building2, 
  Briefcase, 
  FolderOpen, 
  Settings,
  HelpCircle,
  Bot,
  Plus,
  FileText,
  Activity,
  LogOut,
  User,
  Sun,
  Moon,
  ChevronsUpDown
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavItem {
  title: string;
  href?: string;
  icon?: React.ElementType;
  children?: NavItem[];
  isOpen?: boolean;
}

const navigationTree: NavItem[] = [
  {
    title: "My Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Zain Kuwait",
    icon: Building2,
    isOpen: true,
    children: [
      {
        title: "Business Support Systems",
        icon: Briefcase,
        isOpen: true,
        children: [
          {
            title: "Division",
            children: [
              {
                title: "Billing & Revenue Management",
                icon: Briefcase, // Using Briefcase as a proxy for the suitcase icon
                isOpen: true,
                children: [
                  { title: "VAS Operations", href: "/plan/vas", icon: FileText },
                  { title: "Billing & Mediation", href: "/plan/billing", icon: FileText },
                  { title: "Charging", href: "/plan/charging", icon: FileText },
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

function TreeItem({ item, level = 0 }: { item: NavItem; level?: number }) {
  const [isOpen, setIsOpen] = useState(item.isOpen || false);
  const [location] = useLocation();
  const isActive = item.href === location;
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="w-full">
      <div 
        className={cn(
          "flex items-center py-1 pr-2 hover:bg-sidebar-accent/50 rounded-sm transition-colors cursor-pointer group",
          isActive && "bg-sidebar-primary/10 text-sidebar-primary"
        )}
        style={{ paddingLeft: `${level * 12 + 12}px` }}
      >
        {/* Indentation lines */}
        {level > 0 && (
          <div 
            className="absolute left-0 w-px bg-sidebar-border h-full"
            style={{ left: `${level * 12}px` }}
          />
        )}

        {hasChildren ? (
          <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
            <CollapsibleTrigger className="flex items-center w-full gap-2">
              {isOpen ? (
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
              )}
              {item.icon && <item.icon className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />}
              <span className="text-sm truncate">{item.title}</span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="relative border-l border-dashed border-sidebar-border ml-[5px] mt-1">
                {item.children?.map((child, idx) => (
                  <TreeItem key={idx} item={child} level={0} /> // Reset level for visual indentation handled by padding
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <Link href={item.href || "#"}>
            <a className="flex items-center w-full gap-2">
              <div className="w-3" /> {/* Spacer for alignment with chevron */}
              {item.icon && <item.icon className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />}
              <span className={cn("text-sm truncate", isActive ? "font-medium" : "text-muted-foreground group-hover:text-foreground")}>
                {item.title}
              </span>
            </a>
          </Link>
        )}
      </div>
    </div>
  );
}

import { useTheme } from "@/components/theme-provider";

export function Sidebar() {
  const { setTheme, theme } = useTheme();

  return (
    <div className="h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col text-sidebar-foreground shrink-0 z-20 relative font-sans transition-colors duration-300">
      {/* Brand Header */}
      <div className="p-6 border-b border-sidebar-border bg-sidebar flex flex-col items-center justify-center gap-0 text-center">
        <div className="h-32 w-32 flex items-center justify-center mx-auto transition-transform duration-500 hover:scale-105 -mb-2 -translate-x-2">
           <img 
             src={logoImage} 
             alt="Inertia Logo" 
             className={`h-full w-full object-contain ${theme === 'dark' ? 'filter invert brightness-100' : 'opacity-90'}`} 
           />
        </div>
        <div>
          <h1 className="font-display font-bold text-3xl tracking-wider text-sidebar-foreground">INERTIA</h1>
          <p className="text-xs text-muted-foreground font-mono tracking-[0.2em] mt-1">BCM ZAIN KUWAIT</p>
        </div>
      </div>

      {/* Tree Navigation */}
      <nav className="flex-1 p-2 overflow-y-auto space-y-1 custom-scrollbar">
        {navigationTree.map((item, idx) => (
          <TreeItem key={idx} item={item} />
        ))}
      </nav>

      {/* User Profile & Actions */}
      <div className="p-4 border-t border-sidebar-border bg-sidebar mt-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-sidebar-accent transition-colors group text-left">
              <Avatar className="h-9 w-9 border border-border">
                <AvatarImage src="" alt="Thamer Alrasheed" />
                <AvatarFallback className="bg-primary/10 text-primary font-medium">TA</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">Thamer Alrasheed</p>
                <p className="text-xs text-muted-foreground truncate">BCM Manager</p>
              </div>
              <ChevronsUpDown className="h-4 w-4 text-muted-foreground group-hover:text-sidebar-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 mb-2" align="start" side="right" sideOffset={10}>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Thamer Alrasheed</p>
                <p className="text-xs leading-none text-muted-foreground">thamer@zain.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </DropdownMenuItem>
            <Link href="/settings">
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
            </Link>
            <Link href="/help">
              <DropdownMenuItem>
                <HelpCircle className="mr-2 h-4 w-4" />
                <span>Help & Support</span>
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <Link href="/login">
              <DropdownMenuItem className="text-red-500 focus:text-red-500">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign out</span>
              </DropdownMenuItem>
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
