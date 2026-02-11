import { memo } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, Flex, Link, useDisclosure } from "@chakra-ui/react";
import { HamburgerButton } from "./HamburgerButton";
import { NavDrawer } from "./NavDrawer";

const navLinks = [
  { to: "/home/user-management", label: "ユーザーページ" },
  { to: "/home/setting", label: "設定ページ" },
];

export const Header = memo(() => {
  const { open: drawerOpen, onOpen, onClose, setOpen } = useDisclosure();
  const location = useLocation();

  return (
    <header>
      <Box as="nav">
        <Flex justify="space-between" align="center" wrap="wrap" gap={2}>
          {/* ユーザー管理ページ（/homeへ） */}
          <Link asChild>
            <RouterLink to="/home">ユーザー管理ページ</RouterLink>
          </Link>

          {/* PC: 横並びナビ */}
          <Flex gap={4} align="center" hideBelow="md">
            {navLinks.map(({ to, label }) => (
              <Link key={to} asChild>
                <RouterLink
                  to={to}
                  aria-current={location.pathname === to ? "page" : undefined}
                >
                  {label}
                </RouterLink>
              </Link>
            ))}
          </Flex>

          {/* SP: ハンバーガーボタン */}
          <HamburgerButton onClick={onOpen} />
        </Flex>
      </Box>

      {/* SP: 左からドロワー */}
      <NavDrawer
        open={drawerOpen}
        onOpenChange={(e) => setOpen(e.open)}
        onClose={onClose}
        links={navLinks}
      />
    </header>
  );
});
