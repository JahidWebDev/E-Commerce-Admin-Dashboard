
import React from "react";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Button,
} from "@material-tailwind/react";

import {
  UserCircleIcon,
  CubeTransparentIcon,
  CodeBracketSquareIcon,
  Square3Stack3DIcon,
  ChevronDownIcon,
  Cog6ToothIcon,
  InboxArrowDownIcon,
  LifebuoyIcon,
  PowerIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

const profileMenuItems = [
  { label: "My Profile", icon: UserCircleIcon },
  { label: "Edit Profile", icon: Cog6ToothIcon },
  { label: "Inbox", icon: InboxArrowDownIcon },
  { label: "Help", icon: LifebuoyIcon },
  { label: "Sign Out", icon: PowerIcon },
];

const navItems = [
  { label: "Account", icon: UserCircleIcon },
  { label: "Blocks", icon: CubeTransparentIcon },
  { label: "Docs", icon: CodeBracketSquareIcon },
];

function ProfileMenu() {
  return (
    <Menu placement="bottom-end">
      <MenuHandler>
        <button className="flex shrink-0 items-center gap-2 rounded-full p-1 hover:bg-gray-100">
          <img
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=150"
            alt="Profile"
            className="!h-10 !w-10 !max-h-10 !max-w-10 rounded-full object-cover"
          />
          <ChevronDownIcon className="h-4 w-4 text-gray-600" />
        </button>
      </MenuHandler>

      <MenuList className="z-[9999] min-w-[180px]">
        {profileMenuItems.map(({ label, icon: Icon }, index) => (
          <MenuItem
            key={label}
            className={`flex items-center gap-3 ${
              index === 4 ? "text-red-500" : ""
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}

function PagesMenu() {
  return (
    <Menu placement="bottom-start">
      <MenuHandler>
        <button className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
          <Square3Stack3DIcon className="h-5 w-5" />
          Pages
          <ChevronDownIcon className="h-3 w-3" />
        </button>
      </MenuHandler>

      <MenuList className="z-[9999] min-w-[250px]">
        <MenuItem>@material-tailwind/html</MenuItem>
        <MenuItem>@material-tailwind/react</MenuItem>
        <MenuItem>Material Tailwind PRO</MenuItem>
      </MenuList>
    </Menu>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="relative z-40 w-full ">
      <div className="mx-auto flex min-h-[76px] w-full  items-center justify-between gap-4 rounded-[6px] border border-gray-200 bg-white px-5 shadow-md">

        {/* Logo */}
        {/* <a
          href="/"
          className="shrink-0 text-lg font-bold text-gray-900"
        >
          Material Tailwind
        </a> */}

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {/* <PagesMenu /> */}

          {/* {navItems.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              <Icon className="h-5 w-5" />
              {label}
            </a>
          ))} */}
        </nav>

        {/* Right Side */}
        <div className="ml-auto flex shrink-0 items-center gap-3">
          {/* <Button
            variant="text"
            size="sm"
            className="hidden normal-case text-gray-900 lg:inline-block"
          >
            Log In
          </Button> */}

          <ProfileMenu />

          {/* <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-full p-2 text-gray-800 hover:bg-gray-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button> */}
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="mx-auto mt-3 max-w-[1100px] rounded-2xl border border-gray-200 bg-white p-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            <PagesMenu />

            {navItems.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Icon className="h-5 w-5" />
                {label}
              </a>
            ))}

            <button className="mt-2 rounded-lg bg-gray-900 px-4 py-3 text-white">
              Log In
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
